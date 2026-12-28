---
title: 'Powtórka i sprawdzian klasy II: logarytmy, wielomiany, Viète, parametr, moduły i planimetria'
requirements: ["II.1", "II.2", "II.5", "III.1", "III.3", "III.4", "III.5", "III.6", "VIII.2"]
minutes: 45
status: szkic
goals:
  - połączysz w jeden spójny zestaw narzędzi kluczowe metody klasy drugiej, obejmujące dzielenie z resztą, zamianę podstawy logarytmu, wzory sześcianów, twierdzenie Bézouta, wzory Viète'a, analizę parametru, dwie wartości bezwzględne oraz planimetrię,
  - rozpoznasz najczęstsze pułapki w zadaniach egzaminacyjnych, w tym przypadek liniowy z parametrem, warunek istnienia pierwiastków oraz część wspólną z założeniem przedziałowym,
  - rozwiążesz zadania otwarte w pełnym zapisie krok po kroku i zweryfikujesz własne rozumowanie ze schematem punktowania,
  - sprawdzisz gotowość z całego materiału klasy drugiej w wielotematycznym teście diagnostycznym.
keywords:
  - powtórka klasy II
  - sprawdzian
  - dzielenie z resztą
  - zamiana podstawy logarytmu
  - twierdzenie Bézouta
  - 'wzory Viète''a'
  - równanie z parametrem
  - dwie wartości bezwzględne
  - twierdzenie Talesa
  - środkowe i dwusieczna
---

## Mapa umiejętności klasy drugiej – jak rozpoznawać właściwe narzędzie?

Podczas zwykłych kartkówek z jednego tematu z góry wiesz, po który wzór sięgnąć. Na sprawdzianie przekrojowym, maturze rozszerzonej oraz w wieloetapowych problemach technicznych i naukowych nikt nie podpowiada nazwy metody. Najtrudniejszy bywa **pierwszy krok** – odczytanie sygnału w treści zadania i dobranie właściwego narzędzia z algebry, funkcji lub geometrii płaskiej (**planimetrii syntetycznej**, czyli geometrii bez układu współrzędnych).

Poniższa tabela porządkuje cztery główne bloki tego roku nauki tak, aby przed rozwiązaniem każdego zadania móc natychmiast namierzyć właściwą strategię i główną pułapkę.

| Blok tematyczny | Sygnał w treści zadania | Główne narzędzie | Typowa pułapka |
|---|---|---|---|
| **Liczby i logarytmy** | Reszta z dzielenia, podzielność, logarytmy o różnych podstawach | Zapis $n = dq + r$ ($d > 0,\; 0 \le r < d$), wzór $\log_a b = \frac{\log_c b}{\log_c a}$ | Ujemna reszta $r < 0$ albo brak sprawdzenia założeń logarytmu |
| **Sześciany i wielomiany** | Wyrażenia $a^3 \pm b^3$, dzielenie przez $(x - a)$, wielomian 3. lub 4. stopnia | Wzory sześcianów, twierdzenie o reszcie, Bézout, grupowanie czynników | Podstawienie $+a$ zamiast $-a$ dla $(x + a)$ lub dzielenie nierówności przez czynnik ze zmienną $x$ |
| **Viète, parametr i moduły** | Suma/iloczyn pierwiastków, parametr $m$, wyrażenie $\lvert A \rvert \pm \lvert B \rvert$ | Warunek $\Delta$ + wzory Viète'a, przypadek $a = 0$, metoda trzech przedziałów | Pominięcie warunku $\Delta \ge 0$, przeoczenie przypadku liniowego, brak części wspólnej z przedziałem |
| **Planimetria syntetyczna** | Proste równoległe, środek ciężkości, dwusieczna kąta wewnętrznego | Twierdzenie Talesa i odwrotne, podział $2 : 1$, proporcja $\frac{\lvert AD \rvert}{\lvert BD \rvert} = \frac{\lvert AC \rvert}{\lvert BC \rvert}$ | Odwrócenie ułamka w twierdzeniu o dwusiecznej lub pomylenie części $\frac{2}{3}$ z $\frac{1}{3}$ |

```recap
title: 'Przypomnienie 1: Fundamenty logarytmów i wielomianów'
prompt: 'Zanim przejdziesz do przykładów przekrojowych, możesz szybko odświeżyć bazowe reguły dla logarytmów i równań wielomianowych.'
tabs:
  - label: 'Prawa działań na logarytmach'
    text: 'Dla $a > 0$, $a \neq 1$ oraz $x, y > 0$ obowiązują wzory: $\log_a(xy) = \log_a x + \log_a y$, $\log_a\frac{x}{y} = \log_a x - \log_a y$ oraz $\log_a(x^k) = k \log_a x$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/prawa-dzialan-na-logarytmach
    linkLabel: 'Wróć do praw działań na logarytmach'
  - label: 'Postać iloczynowa wielomianu'
    text: 'Iloczyn czynników jest równy zeru wtedy i tylko wtedy, gdy co najmniej jeden z tych czynników jest równy zeru. Rozkład na czynniki zamienia trudne równanie wysokiego stopnia na zestaw prostych równań liniowych lub kwadratowych.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wielomianowe-w-postaci-iloczynowej
    linkLabel: 'Wróć do równań wielomianowych'
  - label: 'Jak to się łączy z dzisiejszą powtórką?'
    text: 'W klasie drugiej do tych podstaw dołożyliśmy zamianę podstawy logarytmu na dowolną wspólną podstawę $c$ oraz narzędzia rozkładu wielomianów: wzory sześcianów, twierdzenie Bézouta i grupowanie wyrazów.'
```

```recap
title: 'Przypomnienie 2: Fundamenty modułów, funkcji kwadratowej i podobieństwa'
prompt: 'Drugi zestaw kart łączy bazowe pojęcia z algebry i geometrii z rozszerzonymi metodami rozwiązywania zadań.'
tabs:
  - label: 'Wartość bezwzględna z definicji'
    text: 'Dla dowolnej liczby rzeczywistej $u$ zachodzi $\lvert u \rvert = u$, gdy $u \ge 0$, oraz $\lvert u \rvert = -u$, gdy $u < 0$. To dokładnie ta reguła steruje zdejmowaniem dwóch modułów w kolejnych przedziałach.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-i-nierownosci-z-wartoscia-bezwzgledna
    linkLabel: 'Przypomnij wartość bezwzględną'
  - label: 'Funkcja kwadratowa i wyróżnik'
    text: 'Znak wyróżnika $\Delta = b^2 - 4ac$ rozstrzyga o liczbie pierwiastków rzeczywistych równania $ax^2 + bx + c = 0$ (gdy $a \neq 0$): dwa różne dla $\Delta > 0$, jeden podwójny dla $\Delta = 0$, brak dla $\Delta < 0$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/wlasnosci-funkcji-kwadratowej-z-wykresu-i-wzoru
    linkLabel: 'Przypomnij własności funkcji kwadratowej'
  - label: 'Trójkąty podobne jako most do planimetrii'
    text: 'Zarówno twierdzenie Talesa, jak i dowody twierdzeń o środkowych oraz o dwusiecznej kąta wewnętrznego wyrastają z równości stosunków odpowiednich boków w trójkątach podobnych.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-1
    linkLabel: 'Przypomnij trójkąty podobne'
```

## Blok 1: Logarytmy, wzory sześcianów i wielomiany w akcji

W pierwszym bloku pokażemy dwa zadania łączące po kilka umiejętności naraz. Najpierw połączymy zamianę podstawy logarytmu z wzorem na różnicę sześcianów, a następnie twierdzenie o reszcie z rozkładem wielomianu i rozwiązaniem nierówności wielomianowej.

```derivation
title: 'Przykład przekrojowy 1: Zamiana podstawy logarytmu i różnica sześcianów'
intro: 'Oblicz bez użycia kalkulatora dokładną wartość wyrażenia $A = \log_4 9 \cdot \log_3 8 + \frac{1001^3 - 999^3}{1001^2 + 1001 \cdot 999 + 999^2}$.'
idea: 'To suma dwóch niezależnych składników – liczymy je osobno. W iloczynie logarytmów przechodzimy na wspólną podstawę $2$ (bo $4 = 2^2$ i $8 = 2^3$), a licznik ułamka rozkładamy wzorem $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ – jego drugi nawias to dokładnie mianownik.'
parts:
  - label: 'Iloczyn logarytmów'
    task: '\log_4 9 \cdot \log_3 8'
    steps:
      - eq: '\log_4 9 \cdot \log_3 8 = \frac{\log_2 9}{\log_2 4} \cdot \frac{\log_2 8}{\log_2 3}'
        op: 'Liczymy $\log_2 4 = 2$ i $\log_2 8 = 3$, a $\log_2 9$ zapisujemy jako $2\log_2 3$'
        why: '$2^2 = 4$ i $2^3 = 8$. Z kolei $9 = 3^2$, a prawo logarytmu potęgi wyciąga wykładnik $2$ przed logarytm. Tak w liczniku pojawia się ten sam $\log_2 3$, który stoi w mianowniku.'
      - eq: '\log_4 9 \cdot \log_3 8 = \frac{2\log_2 3}{2} \cdot \frac{3}{\log_2 3}'
        op: 'Skracamy $2$ oraz $\log_2 3$'
        why: 'Wolno, bo $\log_2 3 \neq 0$ – logarytm jest zerem tylko dla liczby $1$.'
    final: '\log_4 9 \cdot \log_3 8 = 3'
  - label: 'Ułamek z sześcianami'
    task: '\frac{1001^3 - 999^3}{1001^2 + 1001 \cdot 999 + 999^2}'
    steps:
      - eq: '\frac{1001^3 - 999^3}{1001^2 + 1001 \cdot 999 + 999^2}'
        op: 'Licznik rozkładamy ze wzoru na różnicę sześcianów'
        why: 'Dla $a = 1001$ i $b = 999$ mamy $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$. Drugi nawias to dokładnie mianownik, więc nie trzeba niczego potęgować.'
      - eq: '\frac{(1001 - 999)(1001^2 + 1001 \cdot 999 + 999^2)}{1001^2 + 1001 \cdot 999 + 999^2}'
        op: 'Skracamy wspólny nawias – zostaje $1001 - 999$'
        why: 'Mianownik to suma trzech liczb dodatnich, więc na pewno nie jest zerem.'
    final: '\frac{1001^3 - 999^3}{1001^2 + 1001 \cdot 999 + 999^2} = 1001 - 999 = 2'
result: 'Dodajemy oba składniki: $A = 3 + 2 = 5$. Szukana wartość wyrażenia $A$ jest dokładnie równa $5$.'
```

Teraz połączmy twierdzenie Bézouta, dzielenie wielomianu przez dwumian oraz rozwiązywanie nierówności wielomianowej. Przypomnijmy, że **wykres znaków (metoda wężyka)** to uproszczony szkic pokazujący wyłącznie miejsca zerowe i znaki wielomianu na kolejnych przedziałach, bez zachowania skali wysokości.

```derivation
title: 'Przykład przekrojowy 2: Twierdzenie Bézouta, dzielenie i nierówność wielomianowa'
intro: 'Wielomian $W(x) = x^3 - 2x^2 - 5x + m$ jest podzielny przez dwumian $(x - 1)$. Wyznacz wartość parametru $m$, rozłóż wielomian $W(x)$ na czynniki liniowe i rozwiąż nierówność $W(x) \ge 0$.'
idea: 'Twierdzenie Bézouta: $(x - 1)$ dzieli $W(x)$ dokładnie wtedy, gdy $W(1) = 0$ – to daje $m$. Znany czynnik $(x - 1)$ pozwala obniżyć stopień do trójmianu kwadratowego, a z pełnego rozkładu znak iloczynu odczytujemy metodą wykresu znaków („wężyka”).'
parts:
  - label: 'Parametr $m$'
    task: 'W(1) = 0'
    steps:
      - eq: '1^3 - 2 \cdot 1^2 - 5 \cdot 1 + m = 0'
        op: 'Liczymy: $1 - 2 - 5 = -6$'
      - eq: 'm - 6 = 0'
        op: 'Dodajemy $6$ do obu stron'
    final: 'm = 6'
  - label: 'Rozkład'
    task: 'W(x) = x^3 - 2x^2 - 5x + 6'
    steps:
      - eq: 'W(x) = x^3 - 2x^2 - 5x + 6'
        op: 'Dzielimy $W(x)$ przez $(x - 1)$ schematem Hornera'
        why: 'Skoro $W(1) = 0$, dzielenie wychodzi bez reszty, a iloraz ma stopień $2$. Schemat Hornera dla $a = 1$ i współczynników $1, -2, -5, 6$ daje $1$, $-1$, $-6$ i resztę $0$.'
      - eq: 'W(x) = (x - 1)(x^2 - x - 6)'
        note: 'Kontrola: po wymnożeniu $(x - 1)(x^2 - x - 6)$ i redukcji wyrazów podobnych wraca $x^3 - 2x^2 - 5x + 6$.'
        op: 'Rozkładamy trójmian $x^2 - x - 6$'
        why: '$\Delta = (-1)^2 - 4 \cdot 1 \cdot (-6) = 25$, więc pierwiastki to $\frac{1 - 5}{2} = -2$ i $\frac{1 + 5}{2} = 3$, a trójmian to $(x + 2)(x - 3)$.'
    final: 'W(x) = (x + 2)(x - 1)(x - 3)'
  - label: 'Nierówność'
    task: '(x + 2)(x - 1)(x - 3) \ge 0'
    steps:
      - eq: '(x + 2)(x - 1)(x - 3) \ge 0'
        op: 'Szkicujemy „wężyk” przez pierwiastki $-2$, $1$ i $3$'
        why: 'Dla dużych $x$ wszystkie trzy nawiasy są dodatnie, więc wykres zaczyna się z prawej nad osią (przy $x^3$ stoi $+1$). Pierwiastki są jednokrotne: przy przejściu przez każdy z nich jeden nawias zmienia znak, więc zmienia się znak całego iloczynu.'
      - eq: 'W(x) > 0 \iff x \in (-2, 1) \cup (3, +\infty)'
        op: 'Dołączamy pierwiastki, bo nierówność jest nieostra ($\ge$)'
    final: 'x \in [-2, 1] \cup [3, +\infty)'
result: 'Parametr wynosi $m = 6$, wielomian ma rozkład $W(x) = (x + 2)(x - 1)(x - 3)$, a zbiorem rozwiązań nierówności $W(x) \ge 0$ jest suma przedziałów $[-2, 1] \cup [3, +\infty)$.'
```

Sprawdź teraz ten rozkład i zmianę krotności pierwiastka na interaktywnym wykresie znaków.

```scene
model: matematyka/fala-wielomianu-krotnosc
title: 'Przypomnij i sprawdź: wężyk dla W(x) ≥ 0'
caption: 'Wielomian z przykładu przekrojowego 2: $W(x) = (x - 1)(x + 2)(x - 3)$ – te same czynniki co w $(x + 2)(x - 1)(x - 3)$, tylko w innej kolejności. Wężyk ma te same miejsca zerowe i znaki co $W$, ale wysokości łuków nie są w skali. W kroku „Sprawdź” odpowiedz, zanim przejdziesz dalej.'
height: 460
params: { tryb: znaki, przyklad: zysk, nierownosc: brak, znak: '+', k1: 1, k2: 1, k3: 1 }
controls:
  - { id: k1, label: 'Krotność czynnika (x − 1)', type: slider, min: 1, max: 4, step: 1, value: 1 }
  - id: nierownosc
    label: Nierówność
    type: choice
    value: brak
    options: [{ value: brak, label: 'brak' }, { value: '≥', label: '≥ 0' }, { value: '>', label: '> 0' }, { value: '≤', label: '≤ 0' }, { value: '<', label: '< 0' }]
steps:
  - title: 'Przypomnij: start z prawej nad osią'
    text: 'Współczynnik przy $x^3$ to $+1$, więc dla dużych $x$ wielomian jest dodatni i wężyk startuje z prawej **nad** osią. Pierwiastki $-2$, $1$, $3$ są jednokrotne – przy każdym wężyk przebija oś. Naciśnij „Rysuj wężyk”.'
    focus: wykres
    state: { nierownosc: brak, k1: 1 }
  - title: 'Odczytaj W(x) ≥ 0'
    text: 'Nad osią leżą $(-2;\; 1)$ i $(3;\; +\infty)$. Nierówność nieostra dołącza pierwiastki (pełne kółka): $x \in [-2;\; 1] \cup [3;\; +\infty)$ – tak jak w kroku 5 przykładu.'
    focus: rozwiazanie
    state: { nierownosc: '≥', k1: 1 }
  - title: 'Sprawdź: czynnik (x − 1) podwójny'
    text: 'Jaki byłby zbiór rozwiązań nierówności $(x + 2)(x - 1)^2(x - 3) \ge 0$? Pomyśl, co dzieje się z wężykiem przy $x = 1$, zanim przejdziesz dalej.'
    state: { nierownosc: brak, k1: 1 }
  - title: Odpowiedź
    text: 'Kwadrat nie zmienia znaku, więc przy $x = 1$ wężyk dotyka osi i się od niej odbija. Nad osią zostają $(-\infty;\; -2)$ i $(3;\; +\infty)$, a punkt $1$ dochodzi jako izolowany: $x \in (-\infty;\; -2] \cup \{1\} \cup [3;\; +\infty)$.'
    focus: rozwiazanie
    state: { nierownosc: '≥', k1: 2 }
  - title: Twoja kolej
    text: 'Zmieniaj krotność czynnika $(x - 1)$ i znak nierówności. Krotność nieparzysta – przebicie, parzysta – odbicie. Przy nierówności ostrej pierwiastki odpadają.'
    state: { nierownosc: '>', k1: 3 }
parts:
  - id: wzor
    name: Postać iloczynowa
    text: 'Wielomian rozłożony na czynniki liniowe z krotnościami.'
  - id: wykres
    name: Wężyk
    text: 'Schematyczny wykres: te same miejsca zerowe, znaki i krotności co $W$, wysokości łuków nie w skali.'
  - id: pierwiastki
    name: Pierwiastki
    text: 'Pod każdym pierwiastkiem jego krotność. Pełne kółko – punkt należy do rozwiązania.'
  - id: znaki
    name: Znaki przedziałów
    text: 'Znak wielomianu między kolejnymi pierwiastkami.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Grube odcinki na osi i zapis zbioru.'
  - id: rysuj
    name: Rysuj wężyk
    text: 'Rysuje wężyk od prawej strony; w trakcie można go zatrzymać.'
```

## Blok 2: Wzory Viète'a, parametr i dwie wartości bezwzględne

W zadaniach z parametrem i wzorami Viète'a obowiązuje jedna żelazna zasada. Wzory Viète'a na sumę i iloczyn pierwiastków można wprawdzie zapisać z samych współczynników, ale w liczbach rzeczywistych mają sens dopiero wtedy, gdy wyróżnik $\Delta$ gwarantuje istnienie pierwiastków. Zobacz, jak ten warunek odfiltrowuje fałszywego kandydata na parametr $m$.

```derivation
title: 'Przykład przekrojowy 3: Równanie z parametrem i wzory Viète''a'
intro: 'Wyznacz wszystkie wartości parametru $m \in \mathbb{R}$, dla których równanie $x^2 - (m + 2)x + m + 5 = 0$ ma dwa różne pierwiastki rzeczywiste $x_1, x_2$ spełniające warunek $x_1^2 + x_2^2 = 9$.'
idea: 'Najpierw warunek istnienia: dwa różne pierwiastki rzeczywiste są tylko przy $\Delta > 0$. Potem warunek z treści zamieniamy na sumę i iloczyn pierwiastków, które wzory Viète''a dają wprost ze współczynników – bez liczenia samych pierwiastków. Na koniec zostawiamy tylko kandydatów spełniających oba warunki.'
parts:
  - label: 'Warunek $\Delta > 0$'
    task: '\Delta > 0'
    steps:
      - eq: '\Delta = (-(m + 2))^2 - 4 \cdot 1 \cdot (m + 5)'
        op: 'Rozwijamy kwadrat i iloczyn'
        why: 'Przy $x^2$ stoi $1 \neq 0$, więc równanie jest kwadratowe dla każdego $m$. Kwadrat liczby przeciwnej jest taki sam jak kwadrat samej liczby, więc $(-(m + 2))^2 = (m + 2)^2 = m^2 + 4m + 4$.'
      - eq: '\Delta = m^2 + 4m + 4 - 4m - 20'
        op: 'Redukujemy wyrazy podobne i zapisujemy warunek $\Delta > 0$'
      - eq: 'm^2 - 16 > 0'
        op: 'Rozkładamy na $(m - 4)(m + 4) > 0$ i odczytujemy znak'
        why: 'Parabola $y = m^2 - 16$ ma ramiona w górę i miejsca zerowe $-4$ oraz $4$, więc jest dodatnia na zewnątrz przedziału między nimi.'
    final: 'm \in (-\infty, -4) \cup (4, +\infty)'
  - label: 'Warunek $x_1^2 + x_2^2 = 9$'
    task: 'x_1^2 + x_2^2 = 9'
    steps:
      - eq: 'x_1^2 + x_2^2 = 9'
        op: 'Sumę kwadratów zapisujemy przez sumę i iloczyn pierwiastków'
        why: '$(x_1 + x_2)^2 = x_1^2 + 2x_1 x_2 + x_2^2$, więc $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2$ – odejmujemy podwojony iloczyn, który dopisał wzór skróconego mnożenia.'
      - eq: '(x_1 + x_2)^2 - 2x_1 x_2 = 9'
        op: 'Podstawiamy wzory Viète''a: $x_1 + x_2 = m + 2$, $x_1 x_2 = m + 5$'
        why: 'Dla $ax^2 + bx + c = 0$ mamy $x_1 + x_2 = -\frac{b}{a}$ oraz $x_1 x_2 = \frac{c}{a}$, a tu $a = 1$, $b = -(m + 2)$, $c = m + 5$.'
      - eq: '(m + 2)^2 - 2(m + 5) = 9'
        op: 'Rozwijamy nawiasy'
      - eq: 'm^2 + 4m + 4 - 2m - 10 = 9'
        op: 'Przenosimy $9$ na lewą stronę i łączymy wyrazy podobne'
      - eq: 'm^2 + 2m - 15 = 0'
        op: 'Rozkładamy lewą stronę na czynniki'
        why: 'Szukamy dwóch liczb o iloczynie $-15$ i sumie $2$ – to $5$ i $-3$, więc $m^2 + 2m - 15 = (m + 5)(m - 3)$.'
      - eq: '(m + 5)(m - 3) = 0'
        op: 'Iloczyn jest zerem, gdy zeruje się któryś czynnik'
      - eq: 'm = -5 \quad \text{lub} \quad m = 3'
        op: 'Sprawdzamy kandydatów z warunkiem $\Delta > 0$'
        why: 'Liczba $m = 3$ nie należy do $(-\infty, -4) \cup (4, +\infty)$: daje równanie $x^2 - 5x + 8 = 0$ z $\Delta = -7 < 0$, czyli bez pierwiastków rzeczywistych. Wzory Viète''a dały liczbę, ale nie ma pierwiastków, których by ona dotyczyła. Liczba $m = -5$ warunek spełnia.'
    final: 'm = -5'
result: 'Jedyną wartością parametru spełniającą oba warunki zadania jest $m = -5$. (Szybka kontrola dla $m = -5$: równanie $x^2 + 3x = 0$ ma dwa różne pierwiastki $x_1 = 0$ oraz $x_2 = -3$, a $0^2 + (-3)^2 = 9$.)'
```

Przetestuj teraz rodzinę parabol z tego przykładu na interaktywnym wykresie i zobacz wizualnie, dlaczego $m = 3$ odpada.

```scene
model: matematyka/parabola-z-parametrem-viete
title: 'Przypomnij i sprawdź: parametr, delta i Viète'
caption: 'Rodzina parabol z przykładu przekrojowego 3. Przesuwaj $m$ suwakiem albo po osi $m$ pod wykresem. W krokach „Sprawdź” odpowiedz, zanim przejdziesz dalej.'
height: 480
params: { rownanie: 'x2-(m+2)x+m+5', viete: true, pasek: liczba, od: -8, do: 8, xmax: 9, ymax: 12, odpowiedz: true }
controls:
  - { id: m, label: Parametr m, type: slider, min: -8, max: 8, step: 0.5, value: -5 }
steps:
  - title: 'Przypomnij: m = −5'
    text: 'Dla $m = -5$ równanie to $x^2 + 3x = 0$, pierwiastki $0$ i $-3$. Suma $-3 = -\frac{b}{a}$, iloczyn $0 = \frac{c}{a}$ – zero leży na brzegu pasa między pierwiastkami.'
    focus: viete
    state: { m: -5, pasek: liczba, odpowiedz: true }
  - title: 'Sprawdź: dla jakich m są dwa różne pierwiastki?'
    text: 'Oś $m$ pod wykresem jest teraz pusta. Przesuwaj $m$ i obserwuj parabolę: gdzie przecina oś $x$ dwa razy? Odpowiedz, zanim przejdziesz dalej.'
    state: { m: 0, pasek: liczba, odpowiedz: false }
  - title: Odpowiedź
    text: '$\Delta = m^2 - 16 > 0$, czyli $m \in (-\infty; -4) \cup (4; +\infty)$ – zielone kawałki osi $m$. W $m = -4$ i $m = 4$ parabola tylko dotyka osi.'
    focus: os-parametru
    state: { m: 6, pasek: liczba, odpowiedz: true }
  - title: 'Sprawdź: czy m = 3 przechodzi?'
    text: 'Z warunku $x_1^2 + x_2^2 = 9$ wyszli kandydaci $m = -5$ i $m = 3$. Ustaw $m = 3$ i zdecyduj, czy wolno go przyjąć.'
    state: { m: 0, pasek: liczba, odpowiedz: false }
  - title: Odpowiedź
    text: 'Dla $m = 3$: $x^2 - 5x + 8 = 0$, $\Delta = -7 < 0$. Parabola wisi nad osią – pierwiastków nie ma, więc wzory Viète''a nic tu nie mówią. Zostaje tylko $m = -5$.'
    focus: werdykt
    state: { m: 3, pasek: liczba, odpowiedz: true }
parts:
  - id: wykres
    name: Parabola dla wybranego m
    text: 'Wykres $y = x^2 - (m + 2)x + m + 5$.'
  - id: pierwiastki
    name: Pierwiastki
    text: 'Miejsca zerowe – rozwiązania równania.'
  - id: delta
    name: Wyróżnik
    text: 'Najpierw delta – dopiero potem wzory Viète''a.'
  - id: viete
    name: Suma i iloczyn
    text: '$-\frac{b}{a}$ i $\frac{c}{a}$; przekreślone, gdy $\Delta < 0$.'
  - id: werdykt
    name: Wniosek
    text: 'Liczba i znaki pierwiastków.'
  - id: os-parametru
    name: Oś parametru m
    text: 'Kolor punktu osi to liczba rozwiązań dla danego $m$.'
```

```callout
kind: zapamietaj
title: 'Checklista dla dwóch wartości bezwzględnych (metoda przedziałów)'
text: |
  Gdy w równaniu lub nierówności występują dwie wartości bezwzględne $\lvert A(x) \rvert$ oraz $\lvert B(x) \rvert$:
  1. Wyznacz miejsca zerowe obu wnętrz ($A(x) = 0$ oraz $B(x) = 0$) i uporządkuj je na osi liczbowej – gdy miejsca zerowe są różne, dzielą oś na **trzy rozłączne przedziały**.
  2. W każdym przedziale ustal znak każdego z wyrażeń $A(x)$ i $B(x)$, zdejmij oba moduły (zmieniając znak przy wyrażeniu ujemnym) i rozwiąż powstałe równanie lub nierówność liniową.
  3. **Kluczowy krok:** weź **część wspólną** wyniku z aktualnym przedziałem założeniowym.
  4. Na samym końcu utwórz **sumę zbiorów** ze wszystkich trzech przedziałów.
```

```scene
model: matematyka/dwa-moduly-lamana
title: 'Przypomnij i sprawdź: łamana i prosta'
caption: 'Łamana $y = |x + 1| + |x - 3|$ z lekcji o dwóch modułach i prosta $y = c$ – przeciągaj ją za kółko albo suwakiem. W krokach „Sprawdź” zbiór rozwiązań jest zakryty.'
height: 480
params: { typ: suma, a: -1, b: 3, rel: '=', strefy: true, punkt: false, od: -5, do: 7, ymin: -1, ymax: 12, odpowiedz: true }
controls:
  - { id: c, label: Prawa strona c, type: slider, min: 0, max: 10, step: 1, value: 6 }
steps:
  - title: 'Przypomnij: trzy strefy'
    text: 'Miejsca zerowe $-1$ i $3$ dzielą oś na trzy strefy. W każdej łamana jest funkcją liniową: $-2x + 2$, $4$, $2x - 2$. Prosta $y = 6$ daje dwa rozwiązania: $-2$ i $4$.'
    focus: wzory
    state: { c: 6, odpowiedz: true }
  - title: 'Sprawdź: c = 4 i c = 3'
    text: 'Ile rozwiązań ma $|x + 1| + |x - 3| = 4$, a ile $|x + 1| + |x - 3| = 3$? Przesuń prostą i odpowiedz, zanim przejdziesz dalej.'
    state: { c: 6, odpowiedz: false }
  - title: Odpowiedź
    text: 'Dla $c = 4$ prosta leży na płaskim dnie: każde $x \in [-1; 3]$ – nieskończenie wiele rozwiązań. Dla $c = 3$ prosta przechodzi pod dnem – brak rozwiązań.'
    focus: dno
    state: { c: 4, odpowiedz: true }
parts:
  - id: wykres
    name: Łamana
    text: 'Lewa strona: suma odległości od $-1$ i od $3$.'
  - id: prosta
    name: Prosta y = c
    text: 'Prawa strona równania.'
  - id: strefy
    name: Strefy i znaki
    text: 'Przedziały między miejscami zerowymi i znaki wyrażeń spod modułów.'
  - id: wzory
    name: Wzory w strefach
    text: 'Po zdjęciu modułów – funkcja liniowa w każdej strefie.'
  - id: dno
    name: Płaskie dno
    text: 'Między $-1$ a $3$ suma odległości wynosi stale $4$.'
  - id: rozwiazanie
    name: Rozwiązania
    text: 'Punkty wspólne i zapis zbioru.'
```

## Blok 3: Planimetria syntetyczna – Tales, środkowe i dwusieczna

Przypomnijmy trzy kluczowe pojęcia geometryczne z tego roku. **Dwusieczna kąta wewnętrznego** to półprosta dzieląca kąt trójkąta na dwie równe połowy, a **środkowa** łączy wierzchołek ze środkiem przeciwległego boku. **Środek ciężkości** to wspólny punkt przecięcia wszystkich trzech środkowych, dzielący każdą w stosunku $2 : 1$ od wierzchołka.

Na koniec przeglądu połączmy twierdzenie o dwusiecznej z twierdzeniem Talesa w jednym zadaniu, a potem sprawdź proporcję dwusiecznej na rysunku.

```derivation
title: 'Przykład przekrojowy 4: Twierdzenie o dwusiecznej i twierdzenie Talesa w jednym trójkącie'
intro: 'W trójkącie $ABC$ boki mają długości $\lvert AC \rvert = 6\ \text{cm}$, $\lvert BC \rvert = 9\ \text{cm}$ oraz $\lvert AB \rvert = 10\ \text{cm}$. Dwusieczna kąta $\sphericalangle ACB$ przecina bok $AB$ w punkcie $D$. Przez punkt $D$ poprowadzono prostą równoległą do boku $BC$, która przecina bok $AC$ w punkcie $E$. Oblicz długości odcinków $AD$, $AE$ oraz $DE$.'
idea: 'Twierdzenie o dwusiecznej: dwusieczna dzieli przeciwległy bok w stosunku boków przyległych, $\frac{\lvert AD \rvert}{\lvert DB \rvert} = \frac{\lvert AC \rvert}{\lvert BC \rvert}$. Potem prosta $DE \parallel BC$ odcina trójkąt $ADE$ podobny do $ABC$ – twierdzenie Talesa daje tę samą proporcję dla wszystkich odpowiadających sobie odcinków.'
parts:
  - label: '$\lvert AD \rvert$'
    task: '\frac{x}{10 - x} = \frac{6}{9}'
    idea: 'Oznaczamy $\lvert AD \rvert = x$, wtedy $\lvert BD \rvert = 10 - x$ (dla $0 < x < 10$), i zapisujemy proporcję z twierdzenia o dwusiecznej.'
    steps:
      - eq: '\frac{x}{10 - x} = \frac{6}{9}'
        op: 'Skracamy $\frac{6}{9} = \frac{2}{3}$'
      - eq: '\frac{x}{10 - x} = \frac{2}{3}'
        op: 'Mnożymy na krzyż'
        why: 'To mnożenie obu stron przez $3(10 - x)$ – wolno, bo $10 - x > 0$ dla $x \in (0, 10)$. Tak znikają oba mianowniki.'
      - eq: '3x = 2(10 - x)'
        op: 'Opuszczamy nawias'
      - eq: '3x = 20 - 2x'
        op: 'Dodajemy $2x$ do obu stron'
      - eq: '5x = 20'
        op: 'Dzielimy obie strony przez $5$'
    final: '\lvert AD \rvert = 4\ \text{cm}'
  - label: '$\lvert AE \rvert$'
    task: '\frac{\lvert AE \rvert}{6} = \frac{4}{10}'
    idea: 'Z twierdzenia Talesa: skoro $DE \parallel BC$, to punkt $E$ dzieli bok $AC$ w tym samym stosunku, w jakim $D$ dzieli bok $AB$, czyli $\frac{\lvert AE \rvert}{\lvert AC \rvert} = \frac{\lvert AD \rvert}{\lvert AB \rvert}$.'
    steps:
      - eq: '\frac{\lvert AE \rvert}{6} = \frac{4}{10}'
        op: 'Mnożymy obie strony przez $6$'
    final: '\lvert AE \rvert = \frac{24}{10}\ \text{cm} = 2{,}4\ \text{cm}'
  - label: '$\lvert DE \rvert$'
    task: '\frac{\lvert DE \rvert}{9} = \frac{2}{5}'
    idea: 'Trójkąt $ADE$ jest podobny do $ABC$: kąt przy $A$ jest wspólny, a kąty przy $D$ i $B$ są równe jako odpowiadające przy prostych równoległych. Skala to $\frac{\lvert AD \rvert}{\lvert AB \rvert} = \frac{4}{10} = \frac{2}{5}$, więc odcinek $DE$ to $\frac{2}{5}$ boku $BC$.'
    steps:
      - eq: '\frac{\lvert DE \rvert}{9} = \frac{2}{5}'
        op: 'Mnożymy obie strony przez $9$'
    final: '\lvert DE \rvert = \frac{18}{5}\ \text{cm} = 3{,}6\ \text{cm}'
result: 'Odcinki mają długości $\lvert AD \rvert = 4\ \text{cm}$, $\lvert AE \rvert = 2{,}4\ \text{cm}$ oraz $\lvert DE \rvert = 3{,}6\ \text{cm}$. (Ciekawa kontrola geometryczna: odcinek $EC$ ma długość $6\ \text{cm} - 2{,}4\ \text{cm}$, czyli dokładnie $3{,}6\ \text{cm}$, tyle samo co odcinek $DE$ – ponieważ trójkąt $\triangle ECD$ ma dwa równe kąty przy boku $CD$ i jest równoramienny!)'
```

```scene
model: matematyka/srodkowe-i-dwusieczna-trojkata
title: 'Przypomnij i sprawdź: dwusieczna dzieli bok'
caption: 'Trójkąt z przykładu przekrojowego 4: $AC = 6$ cm, $BC = 9$ cm, $AB = 10$ cm. W kroku „Sprawdź” policz, zanim przejdziesz dalej.'
height: 440
params: { tryb: dwusieczna, ac: 6, bc: 9, ab: 10, jedn: cm, srodek: false, dowod: 0, wynik: true }
controls:
  - { id: srodek, label: 'Pokaż środek M boku AB', type: toggle, value: false }
steps:
  - title: 'Przypomnij: zasada sąsiedztwa'
    text: 'Dwusieczna kąta $C$ dzieli bok $AB$ w stosunku boków przy $C$: odcinek przy $A$ do odcinka przy $B$ jak $AC$ do $BC$.'
    focus: dwusieczna
    state: { srodek: false, wynik: false }
  - title: 'Sprawdź: ile wynosi AD?'
    text: '$AB = 10$ cm, $AC : BC = 6 : 9$. Policz $AD$ i $BD$, zanim przejdziesz dalej.'
    focus: odcinki
    state: { srodek: false, wynik: false }
  - title: Odpowiedź
    text: '$\frac{AD}{10 - AD} = \frac{2}{3}$, więc $AD = 4$ cm i $BD = 6$ cm. Dłuższy kawałek przylega do dłuższego boku $BC$.'
    focus: odcinki
    state: { srodek: true, wynik: true }
parts:
  - id: trojkat
    name: Boki AC i BC
    text: 'Boki przy dzielonym kącie.'
  - id: dwusieczna
    name: Dwusieczna CD
    text: 'Dzieli kąt $C$ na pół.'
  - id: katy
    name: Równe kąty
    text: 'Dwie połówki kąta $ACB$.'
  - id: odcinki
    name: AD i BD
    text: 'Kawałki boku $AB$ w stosunku $AC : BC$.'
  - id: srodek
    name: Środek M
    text: 'Środek boku $AB$ – dla porównania z $D$.'
  - id: obliczenia
    name: Proporcja
    text: 'Stosunek i długości z rysunku.'
```

```match
title: 'Szybki przegląd narzędzi z planimetrii'
task: 'Dopasuj każde twierdzenie do sytuacji, w której stanowi ono właściwe narzędzie.'
pairs:
  - left: 'Twierdzenie Talesa'
    right: 'Masz proste równoległe przecinające ramiona kąta i wyznaczasz nieznane długości odcinków.'
  - left: 'Twierdzenie odwrotne do twierdzenia Talesa'
    right: 'Znasz równość stosunków odpowiednich odcinków na ramionach kąta i dowodzisz równoległości prostych.'
  - left: 'Twierdzenie o środkowych w trójkącie'
    right: 'W zadaniu pojawia się środek ciężkości dzielący każdą środkową w stosunku $2 : 1$ od wierzchołka.'
  - left: 'Twierdzenie o dwusiecznej kąta wewnętrznego'
    right: 'Odcinek dzieli kąt wewnętrzny trójkąta na dwie równe części i wyznacza proporcję na przeciwległym boku.'
```

## Zadania do samodzielnego rozwiązania

Rozwiąż poniższe trzy zadania w trybie sprawdzianu otwartego (ok. 15 minut łącznie), a potem porównaj swój zapis z krokami rozwiązania i schematem punktowania.

```reveal
title: 'Zadanie otwarte 1 (3 pkt): Nierówność z dwiema wartościami bezwzględnymi'
prompt: 'Rozwiąż w zbiorze liczb rzeczywistych nierówność $\lvert x + 2 \rvert + \lvert x - 3 \rvert \le 7$.'
hint: 'Wyznacz miejsca zerowe $x = -2$ oraz $x = 3$, podziel oś liczbową na trzy przedziały: $(-\infty, -2)$, $[-2, 3)$ oraz $[3, +\infty)$, i w każdym z nich pamiętaj o części wspólnej z założeniem!'
idea: 'Wyrażenia $x + 2$ i $x - 3$ zerują się w $-2$ i w $3$ – te punkty dzielą oś na przedziały $(-\infty, -2)$, $[-2, 3)$ i $[3, +\infty)$, w których znaki są stałe. W każdym zdejmujemy moduły z definicji ($\lvert W \rvert = -W$, gdy $W < 0$), rozwiązujemy nierówność liniową i bierzemy część wspólną z przedziałem. Na końcu kawałki sumujemy.'
parts:
  - label: 'I: $x < -2$'
    task: '-(x + 2) - (x - 3) \le 7'
    idea: 'Oba wyrażenia są tu ujemne, więc oba moduły zdejmujemy z minusem.'
    steps:
      - eq: '-(x + 2) - (x - 3) \le 7'
        op: 'Opuszczamy nawiasy'
        why: 'Minus przed nawiasem zmienia znak każdego wyrazu w środku: $-x - 2$ oraz $-x + 3$.'
      - eq: '-x - 2 - x + 3 \le 7'
        op: 'Łączymy wyrazy podobne: $-2x$ oraz $-2 + 3 = 1$'
      - eq: '-2x + 1 \le 7'
        op: 'Odejmujemy $1$ od obu stron'
      - eq: '-2x \le 6'
        op: 'Dzielimy obie strony przez $-2$ i odwracamy znak'
        why: 'Dzielenie przez liczbę ujemną zamienia liczby na przeciwne, a to odwraca ich kolejność na osi – dlatego $\le$ zmienia się w $\ge$.'
      - eq: 'x \ge -3'
        op: 'Bierzemy część wspólną z przedziałem I'
        why: 'Zostają liczby, które są $\ge -3$ i jednocześnie $< -2$.'
    final: 'x \in [-3, -2)'
  - label: 'II: $-2 \le x < 3$'
    task: '(x + 2) - (x - 3) \le 7'
    idea: 'Tu $x + 2 \ge 0$, a $x - 3 < 0$: pierwszy moduł zdejmujemy bez zmian, drugi z minusem.'
    steps:
      - eq: '(x + 2) - (x - 3) \le 7'
        op: 'Opuszczamy nawiasy'
        why: 'Minus przed $(x - 3)$ zmienia znaki obu wyrazów: $-x + 3$.'
      - eq: 'x + 2 - x + 3 \le 7'
        op: 'Łączymy wyrazy podobne – $x$ i $-x$ się znoszą'
      - eq: '5 \le 7'
        op: 'Nierówność prawdziwa dla każdego $x$ z przedziału II'
        why: 'Niewiadoma zniknęła, a $5 \le 7$ to prawda. Rozwiązaniem jest więc cały przedział II – ale tylko on, bo tylko tu tak zdejmowaliśmy moduły.'
    final: 'x \in [-2, 3)'
  - label: 'III: $x \ge 3$'
    task: '(x + 2) + (x - 3) \le 7'
    idea: 'Oba wyrażenia są nieujemne, więc moduły zdejmujemy bez zmiany znaków.'
    steps:
      - eq: '(x + 2) + (x - 3) \le 7'
        op: 'Łączymy wyrazy podobne: $2x$ oraz $2 - 3 = -1$'
      - eq: '2x - 1 \le 7'
        op: 'Dodajemy $1$ do obu stron'
      - eq: '2x \le 8'
        op: 'Dzielimy obie strony przez $2$'
      - eq: 'x \le 4'
        op: 'Bierzemy część wspólną z przedziałem III'
    final: 'x \in [3, 4]'
result: 'Sumujemy: $[-3, -2) \cup [-2, 3) \cup [3, 4]$. Kawałki stykają się w $-2$ i w $3$, a każdy punkt styku należy do kawałka po prawej – sklejają się bez dziur. Zbiorem rozwiązań nierówności jest przedział domknięty $x \in [-3, 4]$.'
answer: |
  **Schemat punktowania (3 pkt):**
  - **1 pkt** – poprawne wyznaczenie miejsc zerowych ($-2$ i $3$) oraz poprawne zdjęcie wartości bezwzględnych we wszystkich trzech przedziałach;
  - **1 pkt** – bezbłędne rozwiązanie nierówności w każdym przedziale z wyznaczeniem części wspólnych: $[-3, -2)$, $[-2, 3)$ oraz $[3, 4]$;
  - **1 pkt** – zapisanie końcowej sumy zbiorów jako przedziału $[-3, 4]$.
```

Zanim zaczniesz zadanie 2, sprawdź na **zegarze reszt** (tarczy pokazującej możliwe reszty z dzielenia przez $9$, czyli liczby od $0$ do $8$), na której godzinie lądują sześciany liczb postaci $3k + 1$.

```scene
model: matematyka/reszty-zegar-modularny
title: 'Przypomnij i sprawdź: sześciany liczb 3k + 1 na zegarze 9'
caption: 'Zegar o $9$ godzinach – możliwe reszty z dzielenia przez $9$. Każdy skok to mnożenie przez $n$, więc kolejne godziny to reszty z $n$, $n^2$ i $n^3$. Liczbę $n$ postaci $3k + 1$ wybierasz przyciskami, wykładnik – suwakiem.'
height: 460
params: { tryb: potegi, d: 9, g: 4, n: 1 }
controls:
  - id: g
    label: 'Liczba n = 3k + 1'
    type: choice
    value: 4
    options: [{ value: 4, label: '4' }, { value: 7, label: '7' }, { value: 10, label: '10' }]
  - { id: n, label: 'Wykładnik', type: slider, min: 1, max: 3, step: 1, value: 1 }
steps:
  - title: 'Przypomnij: n = 3k + 1'
    text: 'Liczby $1, 4, 7, 10, \dots$ dają przy dzieleniu przez $3$ resztę $1$. Weźmy $n = 4$ – na zegarze o $9$ godzinach stoi na godzinie $4$.'
    focus: zegar
    state: { g: 4, n: 1 }
  - title: Kwadrat
    text: '$4^2 = 16 = 9 \cdot 1 + 7$: skok „razy $4$” z godziny $4$ prowadzi na godzinę $7$.'
    state: { g: 4, n: 2 }
  - title: 'Sprawdź: gdzie stanie 4³?'
    text: 'Następny skok to $7 \cdot 4 = 28$. Na której godzinie stanie $4^3$ i co to mówi o liczbie $4^3 - 1$? Policz, zanim przejdziesz dalej.'
    state: { g: 4, n: 2 }
  - title: 'Odpowiedź: godzina 1'
    text: '$28 = 9 \cdot 3 + 1$, więc $4^3$ staje na godzinie $1$. Liczba $4^3 - 1$ stoi o godzinę wcześniej, na godzinie $0$: $63 = 9 \cdot 7$.'
    focus: wzor
    state: { g: 4, n: 3 }
  - title: 'Sprawdź: n = 7'
    text: '$7^2 = 49$ stoi na godzinie $4$. Gdzie stanie $7^3$?'
    state: { g: 7, n: 2 }
  - title: 'Odpowiedź: znowu godzina 1'
    text: '$4 \cdot 7 = 28$ – znowu godzina $1$, więc $7^3 - 1 = 342 = 9 \cdot 38$. Przykłady to jeszcze nie dowód: dla każdego $k$ rozstrzyga rachunek z $(3k + 1)^3$ w zadaniu 2.'
    state: { g: 7, n: 3 }
parts:
  - id: zegar
    name: Zegar modulo 9
    text: 'Godziny $0, 1, \dots, 8$ – reszty z dzielenia przez $9$.'
  - id: cykl
    name: Skoki „razy n”
    text: 'Strzałki między resztami kolejnych potęg.'
  - id: wzor
    name: Rachunek
    text: 'Każda kolejna reszta to poprzednia reszta razy $n$, sprowadzona na tarczę.'
```

```reveal
title: 'Zadanie otwarte 2 (2 pkt): Dzielenie z resztą i wzór na sześcian sumy'
prompt: 'Wykaż, że jeśli liczba całkowita $n$ przy dzieleniu przez $3$ daje resztę $1$, to liczba $n^3 - 1$ jest podzielna przez $9$.'
hint: 'Zapisz liczbę $n$ w postaci $n = 3k + 1$ ($k \in \mathbb{Z}$) i rozwiń wyrażenie $(3k + 1)^3 - 1$ ze wzoru skróconego mnożenia.'
idea: 'Liczbę z resztą $1$ zapisujemy jako $n = 3k + 1$ ($k \in \mathbb{Z}$). Po rozwinięciu sześcianu jedynki się zniosą, a wszystkie pozostałe współczynniki okażą się wielokrotnościami $9$ – wtedy wyłączamy $9$ przed nawias, w którym zostaje liczba całkowita.'
steps:
  - text: 'Istnieje liczba całkowita $k$ taka, że $n = 3k + 1$. Podstawiamy:'
    eq: 'n^3 - 1 = (3k + 1)^3 - 1'
    op: 'Rozwijamy sześcian sumy'
    why: 'Wzór $(a + b)^3 = a^3 + 3a^2 b + 3ab^2 + b^3$ dla $a = 3k$ i $b = 1$: $(3k)^3 = 27k^3$, $3 \cdot 9k^2 \cdot 1 = 27k^2$, $3 \cdot 3k \cdot 1 = 9k$ oraz $1^3 = 1$.'
  - eq: 'n^3 - 1 = (27k^3 + 27k^2 + 9k + 1) - 1'
    op: 'Jedynki się znoszą'
  - eq: 'n^3 - 1 = 27k^3 + 27k^2 + 9k'
    op: 'Wyłączamy $9$ przed nawias'
    why: '$27 = 9 \cdot 3$ i $9 = 9 \cdot 1$ – wszystkie współczynniki dzielą się przez $9$.'
final: 'n^3 - 1 = 9(3k^3 + 3k^2 + k)'
result: 'Ponieważ $k$ jest liczbą całkowitą, wartość wyrażenia $3k^3 + 3k^2 + k$ również jest liczbą całkowitą. Oznacza to, że liczba $n^3 - 1$ jest podzielna przez $9$.'
answer: |
  **Schemat punktowania (2 pkt):**
  - **1 pkt** – poprawny zapis $n = 3k + 1$ ($k \in \mathbb{Z}$) i bezbłędne rozwinięcie wyrażenia $(3k + 1)^3 - 1$ (albo zastosowanie wzoru $n^3 - 1 = (n - 1)(n^2 + n + 1)$ z wykazaniem podzielności obu czynników przez $3$);
  - **1 pkt** – wyłączenie czynnika $9$ przed nawias i pełny wniosek dowodowy odwołujący się do całkowitości czynnika w nawiasie.
```

```reveal
title: 'Zadanie otwarte 3 (3 pkt): Rozkład wielomianu czwartego stopnia przez grupowanie'
prompt: 'Rozwiąż równanie wielomianowe $x^4 - 3x^3 - 4x^2 + 12x = 0$ metodą wyłączania wspólnego czynnika przed nawias.'
hint: 'Zacznij od wyłączenia $x$ ze wszystkich czterech składników, a wewnątrz nawiasu zgrupuj dwa pierwsze wyrazy z dwoma ostatnimi.'
idea: 'Iloczyn jest zerem tylko wtedy, gdy któryś czynnik jest zerem – dlatego rozkładamy lewą stronę na czynniki i każdy przyrównujemy do zera. Najpierw wyłączamy $x$, potem w nawiasie grupujemy wyrazy w pary, z których wychodzi ten sam dwumian.'
steps:
  - eq: 'x^4 - 3x^3 - 4x^2 + 12x = 0'
    op: 'Wyłączamy $x$ przed nawias'
    why: 'Każdy z czterech składników zawiera czynnik $x$.'
  - eq: 'x(x^3 - 3x^2 - 4x + 12) = 0'
    op: 'W nawiasie wyłączamy $x^2$ z dwóch pierwszych wyrazów i $-4$ z dwóch ostatnich'
    why: 'W obu parach zostaje ten sam dwumian $(x - 3)$. Uwaga na znak: $-4x + 12 = -4(x - 3)$, bo $(-4) \cdot (-3) = +12$.'
  - eq: 'x\bigl(x^2(x - 3) - 4(x - 3)\bigr) = 0'
    op: 'Wyłączamy wspólny dwumian $(x - 3)$'
    why: 'Rozdzielność mnożenia czytana od prawej: $x^2 \cdot A - 4 \cdot A = (x^2 - 4) \cdot A$ dla $A = x - 3$.'
  - eq: 'x(x - 3)(x^2 - 4) = 0'
    op: 'Rozkładamy różnicę kwadratów: $x^2 - 4 = (x - 2)(x + 2)$'
  - eq: 'x(x - 3)(x - 2)(x + 2) = 0'
    op: 'Przyrównujemy każdy czynnik do zera'
    why: 'Iloczyn liczb rzeczywistych jest zerem dokładnie wtedy, gdy co najmniej jeden czynnik jest zerem. Każdy z czterech czynników zeruje się dla jednej liczby: $0$, $3$, $2$ albo $-2$.'
final: 'x \in \{-2, 0, 2, 3\}'
answer: |
  **Schemat punktowania (3 pkt):**
  - **1 pkt** – wyłączenie $x$ przed nawias oraz poprawne grupowanie $x^2(x - 3) - 4(x - 3)$;
  - **1 pkt** – doprowadzenie równania do pełnej postaci iloczynowej $x(x - 3)(x - 2)(x + 2) = 0$;
  - **1 pkt** – wskazanie wszystkich czterech rozwiązań $x \in \{-2, 0, 2, 3\}$.
```

## Sprawdź się

```quiz
title: 'Sprawdzian diagnostyczny klasy drugiej (część testowa)'
questions:
  - question: 'Ile wynosi wartość iloczynu $\log_5 16 \cdot \log_2 5$?'
    options:
      - text: '$2$'
        feedback: 'Liczba $16$ to czwarta potęga dwójki ($2^4 = 16$), a nie druga.'
      - text: '$8$'
        feedback: 'Logarytm o podstawie $2$ z liczby $16$ to wykładnik potęgi ($2^4 = 16$), a nie połowa liczby $16$.'
      - text: '$16$'
        feedback: 'Po zamianie podstawy skróceniu ulega $\log_2 5$, ale pozostaje $\log_2 16$, a nie sama liczba $16$.'
      - text: '$4$'
        correct: true
    explanation: |
      Zamieniamy podstawę pierwszego logarytmu z $5$ na $2$:

      $$
      \log_5 16 \cdot \log_2 5 = \frac{\log_2 16}{\log_2 5} \cdot \log_2 5
      $$

      Po skróceniu niezerowego czynnika $\log_2 5$ zostaje pojedynczy logarytm:

      $$
      \log_5 16 \cdot \log_2 5 = \log_2 16
      $$

      Ponieważ $2^4 = 16$, ostateczna wartość wynosi:

      $$
      \log_2 16 = 4
      $$
  - question: 'Dla jakich wartości parametru $m \in \mathbb{R}$ równanie $(m - 2)x^2 + 4x + 2 = 0$ ma **dokładnie jedno** rozwiązanie rzeczywiste?'
    options:
      - text: 'Wyłącznie dla $m = 4$.'
        feedback: 'Warunek $\Delta = 0$ wychwytuje tylko przypadek równania kwadratowego ($m \neq 2$). Przeoczono przypadek liniowy, gdy znika składnik z $x^2$!'
      - text: 'Dla $m = 2$ oraz dla $m = 4$.'
        correct: true
      - text: 'Wyłącznie dla $m = 2$.'
        feedback: 'Dla $m = 2$ równanie rzeczywiście staje się liniowe i ma jedno rozwiązanie, ale istnieje jeszcze jedna wartość parametru $m \neq 2$, dla której $\Delta = 0$.'
      - text: 'Dla każdego $m \in (-\infty, 4]$.'
        feedback: 'Dla $m < 4$ (i $m \neq 2$) wyróżnik $\Delta = 32 - 8m$ jest dodatni, więc równanie ma dwa różne rozwiązania, a nie jedno.'
    explanation: |
      Analizujemy osobno przypadek liniowy ($a = 0$) i kwadratowy ($a \neq 0$):

      1. Dla $m = 2$ równanie przyjmuje postać liniową:

      $$
      4x + 2 = 0
      $$

      Ma ono dokładnie jedno rozwiązanie $x = -\frac{1}{2}$, więc $m = 2$ spełnia warunki zadania.

      2. Dla $m \neq 2$ równanie jest kwadratowe i ma jedno rozwiązanie dokładnie wtedy, gdy $\Delta = 0$:

      $$
      4^2 - 4(m - 2) \cdot 2 = 0
      $$

      $$
      16 - 8m + 16 = 0
      $$

      $$
      32 - 8m = 0
      $$

      $$
      m = 4
      $$

      Łącznie warunki zadania spełniają dwie wartości parametru: $m = 2$ oraz $m = 4$.
  - question: 'Wielomian $W(x) = 2x^3 - 3x^2 + x - 5$ dzielimy przez dwumian $(x + 1)$. Ile wynosi reszta z tego dzielenia?'
    options:
      - text: '$-5$'
        feedback: 'Liczba $-5$ to wartość $W(1)$ (reszta z dzielenia przez $x - 1$) oraz $W(0)$. Dzielnik $(x + 1)$ zapisujemy jako $x - (-1)$, więc podstawiamy $x = -1$.'
      - text: '$1$'
        feedback: 'Sprawdź znaki potęg liczby ujemnej: $(-1)^3 = -1$, natomiast $(-1)^2 = +1$, a trzeci składnik to $+(-1) = -1$.'
      - text: '$-11$'
        correct: true
      - text: '$11$'
        feedback: 'Wszystkie cztery składniki po podstawieniu $x = -1$ są ujemne, więc ich suma również musi być ujemna.'
    explanation: |
      Z twierdzenia o reszcie z dzielenia wielomianu przez dwumian $(x - a)$ dla $(x + 1) = (x - (-1))$ podstawiamy $x = -1$:

      $$
      W(-1) = 2 \cdot (-1)^3 - 3 \cdot (-1)^2 + (-1) - 5
      $$

      $$
      W(-1) = -2 - 3 - 1 - 5
      $$

      $$
      W(-1) = -11
      $$
  - question: 'W trójkącie $ABC$ punkt $S$ jest środkiem ciężkości, a prosta przechodząca przez punkt $S$ i równoległa do boku $AB$ przecina boki $AC$ oraz $BC$ odpowiednio w punktach $P$ i $Q$. Jeśli $\lvert AB \rvert = 15\ \text{cm}$, jaka jest długość odcinka $PQ$?'
    options:
      - text: '$10\ \text{cm}$'
        correct: true
      - text: '$7{,}5\ \text{cm}$'
        feedback: 'Połowę długości boku $AB$ ma odcinek łączący środki boków $AC$ i $BC$. Środek ciężkości $S$ dzieli środkową z wierzchołka $C$ w stosunku $2 : 1$, a nie $1 : 1$.'
      - text: '$5\ \text{cm}$'
        feedback: 'Liczba $5\ \text{cm}$ to $\frac{1}{3}$ długości boku $AB$ – to część środkowej przy boku $AB$. W trójkącie $\triangle CPQ$ skalę podobieństwa liczymy od wierzchołka $C$, czyli $\frac{2}{3}$.'
      - text: '$12\ \text{cm}$'
        feedback: 'Skala podobieństwa trójkątów $\triangle CPQ$ i $\triangle CAB$ wynosi $\frac{2}{3}$, a $\frac{2}{3} \cdot 15 = 10\ \text{cm}$.'
    explanation: |
      Poprowadźmy środkową $CF$ do boku $AB$ – przechodzi ona przez punkt $S$, dzieląc się w stosunku $\frac{\lvert CS \rvert}{\lvert CF \rvert} = \frac{2}{3}$. Ponieważ $PQ \parallel AB$ (czyli także $PS \parallel AF$), z twierdzenia Talesa w kącie $\sphericalangle ACF$ otrzymujemy:

      $$
      \frac{\lvert CP \rvert}{\lvert CA \rvert} = \frac{\lvert CS \rvert}{\lvert CF \rvert}
      $$

      Następnie z podobieństwa trójkątów $\triangle CPQ \sim \triangle CAB$ wynika proporcja dla boków równoległych:

      $$
      \frac{\lvert PQ \rvert}{\lvert AB \rvert} = \frac{\lvert CP \rvert}{\lvert CA \rvert}
      $$

      Podstawiamy $\lvert AB \rvert = 15\ \text{cm}$ oraz $\frac{\lvert CP \rvert}{\lvert CA \rvert} = \frac{2}{3}$:

      $$
      \frac{\lvert PQ \rvert}{15\ \text{cm}} = \frac{2}{3}
      $$

      Mnożymy obie strony przez $15\ \text{cm}$:

      $$
      \lvert PQ \rvert = 10\ \text{cm}
      $$
```

## Podsumowanie

- **Liczby i logarytmy:** reszta $r$ z dzielenia przez $d > 0$ zawsze spełnia $0 \le r < d$, a zamiana podstawy logarytmu na jedną dogodną podstawę $c$ pozwala skracać iloczyny i porównywać logarytmy o różnych podstawach.
- **Wielomiany i sześciany:** wzory na $(a \pm b)^3$ oraz $a^3 \pm b^3$, twierdzenie o reszcie ($R = W(a)$ dla dzielnika $x - a$), twierdzenie Bézouta i grupowanie wyrazów zamieniają równania oraz nierówności wyższych stopni na proste czynniki liniowe i kwadratowe.
- **Parametr i wzory Viète'a:** przy równaniu z parametrem zawsze rozdzielaj przypadek liniowy ($a = 0$) od kwadratowego ($a \neq 0$), a po użyciu wzorów Viète'a zawsze filtruj otrzymane wartości parametru przez warunek znaku wyróżnika $\Delta$.
- **Dwie wartości bezwzględne:** dwa miejsca zerowe dzielą oś na trzy przedziały; w każdym przedziale bierz część wspólną wyniku z przedziałem, a w odpowiedzi końcowej łącz wszystkie trzy rozwiązania sumą zbiorów.
- **Planimetria syntetyczna:** twierdzenie Talesa i twierdzenie odwrotne, podział środkowych w stosunku $2 : 1$ oraz twierdzenie o dwusiecznej kąta wewnętrznego tworzą jeden spójny zestaw narzędzi do zamiany warunków kątowych i równoległości na proporcje długości.
