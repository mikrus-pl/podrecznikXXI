---
title: 'Powtórka i sprawdzian klasy I: logarytmy, wzory wyższych stopni, nierówności, parametr i złożenia'
requirements: ["II.2", "II.4", "II.5", "II.6", "III.1", "III.2", "III.3", "III.4", "III.5", "III.6", "III.7", "V.1", "V.2"]
minutes: 50
status: recenzja
goals:
  - rozpoznasz właściwe narzędzie algebraiczne z całego materiału klasy I bez podpowiedzi w nagłówku zadania,
  - unikniesz siedmiu najczęstszych pułapek klasy I w logarytmach, nierównościach, zadaniach z parametrem oraz złożeniach funkcji,
  - rozwiążesz pięć przekrojowych zadań otwartych krok po kroku i zweryfikujesz poprawność każdego przejścia,
  - ocenisz samodzielnie swoją gotowość w ośmiopytaniowym sprawdzianie diagnostycznym z całego roku.
keywords:
  - powtórka klasy I
  - sprawdzian
  - zamiana podstawy logarytmu
  - dowodzenie nierówności
  - dwumian Newtona
  - nierówności z wartością bezwzględną
  - nierówności wielomianowe
  - nierówności wymierne
  - nierówności z parametrem
  - 'wzory Viète''a'
  - złożenie funkcji
---

## Zanim rozwiążesz sprawdzian: rozpoznaj narzędzie i omiń pułapki

Podczas zwykłej kartkówki z jednego tematu wybór metody jest z góry przesądzony, bo nazwa działu widnieje nad poleceniem. Na sprawdzianie przekrojowym i na egzaminie rozszerzonym zadania z logarytmów, wzorów wyższych stopni, nierówności, parametru i funkcji są przemieszane. Najwięcej punktów nie ucieka wcale na trudnych rachunkach, lecz na **jednym pominiętym założeniu**: na mnożeniu nierówności przez mianownik, na zgubieniu przypadku liniowego przy parametrze albo na odczytaniu dziedziny złożenia z uproszczonego wzoru.

Ta lekcja działa jak osobisty warsztat diagnostyczny przed sprawdzianem. Najpierw masz pod ręką mapę ratunkową z podstaw oraz zestawienie siedmiu najgroźniejszych pułapek klasy I, potem pięć przekrojowych zadań otwartych z pełnym rozwiązaniem krok po kroku, a na końcu ośmiopytaniowy sprawdzian testowy.

```recap
title: Mapa ratunkowa – jeśli zacinają się podstawy
prompt: Jeśli w zadaniach rozszerzonych kłopoty zaczynają się już przy znakach, nawiasach, paraboli lub dziedzinie ułamka, odśwież właściwy fundament.
tabs:
  - label: Nawiasy, minus i kolejność działań
    text: 'Znak minus przed nawiasem zmienia znak każdego składnika w środku: $-(a - b) = -a + b$. Przy mnożeniu lub dzieleniu nierówności przez liczbę ujemną zawsze odwracasz znak nierówności (na przykład $-2x \le 6 \iff x \ge -3$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Otwórz lekcję o nawiasach i kolejności działań
  - label: Wzory skróconego mnożenia stopnia drugiego
    text: 'Trzy podstawowe tożsamości: $(a + b)^2 = a^2 + 2ab + b^2$, $(a - b)^2 = a^2 - 2ab + b^2$ oraz $a^2 - b^2 = (a - b)(a + b)$. Służą zarówno do szybkiego rozwijania, jak i do zwijania wyrażeń do kwadratu w dowodach nierówności.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
  - label: Nierówności kwadratowe i parabola
    text: 'Aby rozwiązać nierówność $ax^2 + bx + c > 0$ ($a \neq 0$; lub ze znakiem $<, \ge, \le$), wyznaczasz miejsca zerowe trójmianu, sprawdzasz znak współczynnika $a$ (ramiona w górę dla $a > 0$, w dół dla $a < 0$) i odczytujesz przedziały ze szkicu paraboli. Zapis $[a;\; b]$ oznacza ten sam przedział domknięty co $\langle a;\; b \rangle$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/nierownosci-kwadratowe
    linkLabel: Otwórz lekcję o nierównościach kwadratowych
  - label: Dziedzina wyrażeń wymiernych i równań
    text: 'Zanim przekształcisz wyrażenie lub równanie z niewiadomą w mianowniku, zapisz warunek: każdy mianownik musi być różny od zera. Na końcu każdego zadania sprawdź, czy otrzymane wyniki należą do wyznaczonej dziedziny.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-wymierne-i-dziedzina
    linkLabel: Otwórz lekcję o równaniach wymiernych i dziedzinie
```

## Mapa całego roku – siedem najczęstszych pułapek klasy I i jak ich uniknąć

Przejrzyj poniższą tabelę jak listę kontrolną pilota przed startem. Przy każdej pułapce znajdziesz od razu dokładny link do lekcji, do której warto wrócić, jeśli dany błąd zdarza się jeszcze na kartce.

| Pułapka | Dlaczego prowadzi do błędu | Jak zrobić poprawnie |
|---|---|---|
| **1. Logarytm bez sprawdzenia założeń ($a \neq 1$, $a > 0$, $b > 0$)** | Podstawa $a = 1$ nie daje jednoznacznego logarytmu (bo $1^k = 1$ dla każdego $k$), a przy zamianie podstawy $\log_c 1 = 0$ powoduje dzielenie przez zero. | Zawsze przed rachunkami zapisz wszystkie trzy warunki istnienia $\log_a b$: $a > 0$, $a \neq 1$ oraz $b > 0$. Powtórka: [Zamiana podstawy logarytmu](/lekcja/pp2026-lo-1-matematyka-rozszerzony/zamiana-podstawy-logarytmu). |
| **2. Mnożenie nierówności wymiernej przez mianownik z $x$** | Znak mianownika (na przykład $x - 1$) zależy od wartości $x$, więc nie wiadomo, czy znak nierówności zachować, czy odwrócić. | Wyznacz dziedzinę, przenieś wszystko na jedną stronę, sprowadź do wspólnego mianownika, zamień znak ilorazu na znak iloczynu licznika i mianownika (albo pomnóż przez dodatni kwadrat mianownika), a na końcu odrzuć zera mianownika. Powtórka: [Nierówności wymierne i pułapka mianownika](/lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-wymierne-i-pulapka-mianownika). |
| **3. Gubienie izolowanego punktu przy parzystej krotności w $\le 0$ lub $\ge 0$** | Przy pierwiastku parzystej krotności wykres znaków dotyka osi $OX$ i odbija się, więc po obu jego stronach znak jest taki sam – mimo to w samym punkcie wielomian jest równy $0$. | Po odczytaniu przedziałów dla nierówności ostrej oddzielnie sprawdź wszystkie miejsca zerowe: w nierówności nieostrej ($\le 0$ albo $\ge 0$) dołącz każde z nich, nawet jeśli leży osobno w nawiasie klamrowym $\{x_0\}$. Powtórka: [Nierówności wielomianowe krok po kroku](/lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-wielomianowe-krok-po-kroku). |
| **4. Mylenie części wspólnej ($\cap$) z sumą ($\cup$) w metodzie przedziałów** | Rozwiązanie nierówności wewnątrz strefy znaków bywa szersze niż sama strefa; wzięcie go bez przycięcia dopisuje fałszywe liczby z innego obszaru. | Wewnątrz każdego przedziału bierz **część wspólną** ($\cap$) z założeniem tego przedziału, a na sam koniec połącz wyniki ze wszystkich przedziałów **sumą zbiorów** ($\cup$). Powtórka: [Nierówności z wartością bezwzględną metodą przedziałów](/lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-z-wartoscia-bezwzgledna-metoda-przedzialow). |
| **5. Brak sprawdzenia przypadku liniowego $a(m) = 0$ przy parametrze** | Gdy współczynnik przy $x^2$ znika, równanie albo nierówność przestaje być kwadratowe – wzory na wyróżnik $\Delta$ nie działają, a konkretne $m$ może spełniać warunki zadania. | Zanim użyjesz wyróżnika $\Delta$, zawsze rozpatrz osobno przypadek $a(m) = 0$ przez wstawienie tej wartości $m$ do wyjściowego wzoru, a na końcu zsumuj oba przypadki. Powtórka: [Nierówności liniowe z parametrem](/lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-i-rownania-liniowe-z-parametrem) oraz [Nierówności kwadratowe z parametrem](/lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-kwadratowe-z-parametrem-i-znaki-pierwiastkow). |
| **6. Stosowanie wzorów Viète'a bez warunku $\Delta > 0$ (lub $\Delta \ge 0$)** | Wzory na $-\frac{b}{a}$ i $\frac{c}{a}$ można policzyć nawet wtedy, gdy $\Delta < 0$ i równanie nie ma żadnych pierwiastków rzeczywistych! | Zawsze dołączaj warunek istnienia pierwiastków: $\Delta > 0$ dla dwóch **różnych** pierwiastków albo $\Delta \ge 0$, gdy pierwiastki mogą być równe, i weź część wspólną z warunkami Viète'a. Powtórka: [Nierówności kwadratowe z parametrem i znaki pierwiastków](/lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-kwadratowe-z-parametrem-i-znaki-pierwiastkow). |
| **7. Wyznaczanie dziedziny złożenia $g(f(x))$ z uproszczonego wzoru** | Skracanie ułamków piętrowych lub zapis $(\sqrt{x})^2 = x$ zaciera ograniczenia pochodzące z funkcji wewnętrznej $f$. | Dziedzinę $D_{g \circ f}$ wyznaczaj zawsze **przed** jakimkolwiek upraszczaniem z dwóch warunków naraz: $x \in D_f$ oraz $f(x) \in D_g$. Powtórka: [Symetrie wykresów i złożenia funkcji](/lekcja/pp2026-lo-1-matematyka-rozszerzony/przeksztalcenia-wykresow-i-zlozenia-funkcji). |

## Przypomnij sobie w obrazie

Dwie pułapki z tabeli najłatwiej zobaczyć na rysunku: punkt izolowany (pułapka 3) i dziedzinę złożenia (pułapka 7). W obu scenach pytanie pada w jednym kroku, a odpowiedź – w następnym. Odpowiedz w myślach, zanim przejdziesz dalej.

```scene
model: matematyka/fala-wielomianu-krotnosc
title: 'Pułapka 3 w obrazie: punkt izolowany'
caption: 'Wężyk ma te same miejsca zerowe i znaki co wielomian $x(x - 1)^2(x + 2)$, tylko wysokości łuków nie są w skali. Suwak zmienia krotność czynnika $(x - 1)$.'
height: 460
params: { tryb: znaki, przyklad: krotnosc, nierownosc: brak, znak: '+', k1: 1, k2: 2, k3: 1 }
controls:
  - { id: k2, label: 'Krotność czynnika (x − 1)', type: slider, min: 1, max: 4, step: 1, value: 2 }
steps:
  - title: Przypomnij sobie
    text: 'Wielomian $x(x - 1)^2(x + 2)$ ma pierwiastki $-2$, $0$ i $1$. Czynnik $(x - 1)$ stoi w kwadracie, więc przy $x = 1$ wężyk dotyka osi i odbija się od niej.'
    state: { nierownosc: brak, k2: 2 }
  - title: 'Sprawdź: ≤ 0'
    text: 'Które liczby spełniają nierówność $x(x - 1)^2(x + 2) \le 0$? Zastanów się szczególnie nad liczbą $1$, zanim przejdziesz dalej.'
    state: { nierownosc: brak, k2: 2 }
  - title: 'Odpowiedź: [−2; 0] ∪ {1}'
    text: 'Pod osią leży tylko przedział $(-2;\; 0)$. Nierówność nieostra dokłada wszystkie miejsca zerowe – także izolowany punkt $1$, choć z obu jego stron wężyk jest nad osią.'
    state: { nierownosc: '≤', k2: 2 }
  - title: 'Sprawdź: > 0'
    text: 'Teraz nierówność ostra $x(x - 1)^2(x + 2) > 0$. Czy liczba $1$ należy do jej zbioru rozwiązań?'
    state: { nierownosc: brak, k2: 2 }
  - title: 'Odpowiedź: liczba 1 odpada'
    text: 'Nad osią leży $(-\infty;\; -2) \cup (0;\; 1) \cup (1;\; +\infty)$. W punkcie $1$ wielomian jest równy $0$, a nierówność jest ostra, więc w przedziale nad osią zostaje dziurka.'
    state: { nierownosc: '>', k2: 2 }
  - title: Twoja kolej
    text: 'Zmieniaj krotność czynnika $(x - 1)$. Przy których krotnościach liczba $1$ jest punktem izolowanym rozwiązania nierówności $\le 0$, a przy których staje się końcem przedziału?'
    state: { nierownosc: '≤', k2: 3 }
parts:
  - id: wykres
    name: Wężyk
    text: 'Schematyczny wykres: te same miejsca zerowe, znaki i krotności, wysokości łuków nie w skali.'
  - id: pierwiastki
    name: Pierwiastki i krotności
    text: 'Pod każdym pierwiastkiem jego krotność $k$. Pełne kółko – punkt należy do rozwiązania, puste – nie należy.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Grube odcinki na osi i zapis zbioru.'
```

```scene
model: matematyka/zlozenie-funkcji-maszyny
title: 'Pułapka 7 w obrazie: dziedzina złożenia'
caption: 'Dwie maszyny: $f(x) = \sqrt{x}$ i $g(x) = x^2$, z prawej ten sam wzór po uproszczeniu. Gdy wyniki maszyn są zakryte znakiem zapytania, odpowiedz w myślach i dopiero potem przejdź dalej.'
height: 480
params: { przyklad: pierwiastek-kwadrat, kolejnosc: gf, x: 4, skrot: true, os: false, ukryj: false }
controls:
  - id: kolejnosc
    label: Kolejność
    type: choice
    value: gf
    options: [{ value: gf, label: 'g(f(x))' }, { value: fg, label: 'f(g(x))' }]
  - { id: x, label: 'Liczba x na wejściu', type: slider, min: -6, max: 6, step: 1, value: 4 }
steps:
  - title: Przypomnij sobie
    text: 'Liczba $4$ przechodzi przez $f(x) = \sqrt{x}$ i $g(x) = x^2$: $\sqrt{4} = 2$, a $2^2 = 4$. Wzór $g\bigl(f(x)\bigr) = (\sqrt{x})^2$ upraszcza się do $x$ i daje to samo.'
    state: { kolejnosc: gf, x: 4, os: false, ukryj: false }
  - title: 'Sprawdź: liczba −4'
    text: 'Uproszczony wzór $y = x$ dla liczby $-4$ daje $-4$. Czy $-4$ należy do dziedziny złożenia $g\bigl(f(x)\bigr)$? Odpowiedz, zanim przejdziesz dalej.'
    state: { kolejnosc: gf, x: -4, os: false, ukryj: true }
  - title: 'Odpowiedź: nie należy'
    text: 'Liczba $-4$ zatrzymuje się już na pierwszej maszynie, bo $\sqrt{-4}$ nie istnieje. Dziedzinę wyznaczamy przed upraszczaniem: $[0;\; +\infty)$, choć wzór $x$ przyjmuje każdą liczbę.'
    state: { kolejnosc: gf, x: -4, os: true, ukryj: false }
  - title: 'Sprawdź: odwrotna kolejność'
    text: 'A złożenie $f\bigl(g(x)\bigr) = \sqrt{x^2}$? Czy tym razem liczba $-4$ przejdzie przez obie maszyny?'
    state: { kolejnosc: fg, x: -4, os: false, ukryj: true }
  - title: 'Odpowiedź: przejdzie'
    text: 'Najpierw działa $g$: $(-4)^2 = 16$, a potem $\sqrt{16} = 4$. Każda liczba przechodzi, więc dziedziną jest $\mathbb{R}$, a wzór upraszcza się do $|x|$.'
    state: { kolejnosc: fg, x: -4, os: true, ukryj: false }
parts:
  - id: wejscie
    name: Liczba na wejściu
    text: 'Liczba $x$, którą wrzucamy do pierwszej maszyny.'
  - id: maszyna-f
    name: Maszyna f
    text: '$f(x) = \sqrt{x}$ przyjmuje tylko liczby nieujemne.'
  - id: maszyna-g
    name: Maszyna g
    text: '$g(x) = x^2$ przyjmuje każdą liczbę.'
  - id: wynik
    name: Wynik złożenia
    text: 'Wartość złożenia albo „brak wyniku”, gdy liczba się zatrzymała.'
  - id: skrot
    name: Uproszczony wzór
    text: 'Ten sam wzór po uproszczeniu – przyjmuje liczby, których złożenie może nie przyjmować.'
  - id: dziedzina
    name: Dziedzina złożenia
    text: 'Liczby, które przechodzą przez obie maszyny. Różowe – te, które się zatrzymują.'
```

## Zadania otwarte – pięć przekrojowych prób krok po kroku

Przed rozwiązaniem zestawu pięciu zadań otwartych możesz rozwinąć szybką ściągę z czterech głównych technik rozwiązywania nierówności poznanych w klasie I.

```recap
title: Szybka ściąga z metod nierówności
prompt: Rozwiń kartę odpowiadającą typowi nierówności, aby przypomnieć sobie dokładną kolejność kroków.
tabs:
  - label: Moduły (metoda przedziałów)
    text: '1) Wyznacz miejsca zerowe wyrażeń pod modułami i podziel oś na rozłączne przedziały. 2) W każdym przedziale sprawdź znaki wyrażeń pod modułami, opuść moduły z definicji i rozwiąż nierówność. 3) W każdym przedziale weź część wspólną ($\cap$) z założeniem przedziału. 4) Na koniec połącz wyniki ze wszystkich przedziałów sumą ($\cup$).'
    link: /lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-z-wartoscia-bezwzgledna-metoda-przedzialow
    linkLabel: Otwórz lekcję o wartości bezwzględnej
  - label: Wielomiany (wężyk i krotności)
    text: '1) Przenieś wszystko na jedną stronę (po prawej zero). 2) Rozłóż wielomian na czynniki i odczytaj pierwiastki wraz z krotnościami. 3) Zaczynaj rysowanie wykresu znaków od prawej: nad osią dla dodatniego współczynnika wiodącego, pod osią dla ujemnego. 4) Przebicie przy krotności nieparzystej, odbicie przy parzystej. 5) W nierówności nieostrej ($\le, \ge$) sprawdź punkty izolowane!'
    link: /lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-wielomianowe-krok-po-kroku
    linkLabel: Otwórz lekcję o nierównościach wielomianowych
  - label: Ułamki (nierówności wymierne)
    text: '1) Wyznacz dziedzinę (mianowniki $\neq 0$). 2) Przenieś wszystko na jedną stronę i sprowadź do jednego ułamka $\frac{L(x)}{M(x)}$. 3) Zamień znak ilorazu na znak iloczynu $L(x) \cdot M(x)$ z tym samym znakiem nierówności. 4) Rozwiąż nierówność wielomianową i na końcu wyrzuć wszystkie miejsca zerowe mianownika.'
    link: /lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-wymierne-i-pulapka-mianownika
    linkLabel: Otwórz lekcję o nierównościach wymiernych
  - label: Parametr (przypadki i Viète)
    text: '1) Najpierw sprawdź przypadek liniowy $a(m) = 0$ przez bezpośrednie podstawienie. 2) W przypadku kwadratowym ($a(m) \neq 0$) dobierz warunki geometryczne (na przykład dla $ax^2 + bx + c > 0$ dla każdego $x \in \mathbb{R}$: $a(m) > 0$ oraz $\Delta < 0$). 3) Dla znaków pierwiastków połącz warunek na $\Delta$ ze wzorami Viète''a. 4) Zsumuj przypadek liniowy i kwadratowy.'
    link: /lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-kwadratowe-z-parametrem-i-znaki-pierwiastkow
    linkLabel: Otwórz lekcję o nierównościach z parametrem
```

Spróbuj rozwiązać każde z pięciu poniższych zadań na kartce, a dopiero potem otwórz pełny zapis krok po kroku.

```reveal
title: 'Zadanie 1: Zamiana podstawy logarytmu oraz dowód nierówności algebraicznej'
prompt: 'a) Oblicz dokładną wartość wyrażenia $A = \log_8 25 \cdot \log_5 16$. b) Wykaż, że dla dowolnych liczb rzeczywistych $a$ i $b$ zachodzi nierówność $a^2 + 2b^2 + 4 \ge 2ab + 4b$.'
hint: 'W podpunkcie a) zamień oba logarytmy na wspólną podstawę $2$ ze wzoru $\log_a b = \frac{\log_c b}{\log_c a}$. W podpunkcie b) przenieś wszystkie wyrazy na lewą stronę, rozbij $2b^2$ na $b^2 + b^2$ i zwiń dwa wyrażenia do kwadratów różnic.'
idea: 'W obu podpunktach stosujemy fundamentalne techniki z pierwszego rozdziału: sprowadzenie różnych podstaw logarytmów do jednej potęgowej podstawy $2$ oraz równoważne zwinięcie różnicy stron nierówności do sumy nieujemnych kwadratów.'
parts:
  - label: 'a) Logarytmy'
    task: 'A = \log_8 25 \cdot \log_5 16'
    steps:
      - eq: 'A = \frac{\log_2 25}{\log_2 8} \cdot \frac{\log_2 16}{\log_2 5}'
        op: 'Zamieniamy oba logarytmy na wspólną podstawę $2$'
        why: 'Liczby $8 = 2^3$ i $16 = 2^4$ są potęgami dwójki, a założenia wzoru na zamianę podstawy są spełnione ($8 > 0$, $8 \neq 1$, $5 > 0$, $5 \neq 1$, $2 > 0$, $2 \neq 1$).'
      - eq: 'A = \frac{\log_2(5^2)}{3} \cdot \frac{4}{\log_2 5}'
        op: 'Obliczamy $\log_2 8 = 3$, $\log_2 16 = 4$ i zapisujemy $25 = 5^2$'
        why: 'Z definicji logarytmu: $2^3 = 8$ oraz $2^4 = 16$. Zapisanie $25$ jako $5^2$ przygotowuje zastosowanie prawa logarytmu potęgi.'
      - eq: 'A = \frac{2\log_2 5}{3} \cdot \frac{4}{\log_2 5}'
        op: 'Wyciągamy wykładnik $2$ przed logarytm i skracamy czynnik $\log_2 5$'
        why: 'Ponieważ $5 \neq 1$, liczba $\log_2 5$ jest różna od zera, więc wolno przez nią skrócić licznik pierwszego ułamka z mianownikiem drugiego.'
      - eq: 'A = \frac{2 \cdot 4}{3}'
        op: 'Wykonujemy mnożenie w liczniku'
        why: 'Otrzymujemy nieskracalny ułamek zwykły.'
    final: 'A = \frac{8}{3}'
  - label: 'b) Dowód nierówności'
    task: 'a^2 + 2b^2 + 4 \ge 2ab + 4b'
    steps:
      - eq: 'a^2 + 2b^2 + 4 \ge 2ab + 4b'
        op: 'Odejmujemy $(2ab + 4b)$ od obu stron nierówności'
        why: 'Badamy znak różnicy lewej i prawej strony – odejmowanie tego samego wyrażenia od obu stron jest przejściem równoważnym.'
      - eq: 'a^2 + 2b^2 + 4 - 2ab - 4b \ge 0'
        op: 'Rozbijamy $2b^2$ na sumę $b^2 + b^2$ i grupujemy wyrazy w dwa trójmiany'
        why: 'Pierwsza grupa pasuje do wzoru $(a - b)^2 = a^2 - 2ab + b^2$, a druga do wzoru $(b - 2)^2 = b^2 - 4b + 4$.'
      - eq: '(a^2 - 2ab + b^2) + (b^2 - 4b + 4) \ge 0'
        op: 'Zwijamy oba trójmiany do kwadratów różnic'
      - eq: '(a - b)^2 + (b - 2)^2 \ge 0'
        op: 'Oceniamy znak każdego składnika sumy'
        why: 'Dla dowolnych liczb rzeczywistych $a$ i $b$ kwadraty są nieujemne: $(a - b)^2 \ge 0$ oraz $(b - 2)^2 \ge 0$. Suma dwóch liczb nieujemnych jest nieujemna.'
    final: '(a - b)^2 + (b - 2)^2 \ge 0 \quad \text{(prawda dla każdych } a,\, b \in \mathbb{R}\text{)}'
result: 'W podpunkcie a) dokładna wartość wynosi $A = \frac{8}{3}$. W podpunkcie b) wszystkie przekształcenia były równoważne i doprowadziły do prawdziwej nierówności $(a - b)^2 + (b - 2)^2 \ge 0$ (równość zachodzi wyłącznie dla $a = b = 2$), co kończy dowód.'
```

```reveal
title: 'Zadanie 2: Wzór na różnicę sześcianów i wyznaczanie wyrazu z dwumianu Newtona'
prompt: 'a) Oblicz bez kalkulatora wartość ułamka $B = \frac{203^3 - 197^3}{203^2 + 203 \cdot 197 + 197^2}$. b) Wyznacz współczynnik stojący przy $x^3$ w rozwinięciu potęgi dwumianu $(2x - 1)^5$.'
hint: 'W podpunkcie a) rozłóż licznik ze wzoru $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$. W podpunkcie b) zastosuj wzór ogólny na wyraz rozwinięcia Newtona $\binom{n}{k} a^{n - k} b^k$ dla $n = 5$, $a = 2x$ oraz $b = -1$.'
idea: 'Wzory wyższych stopni i wzór dwumianowy Newtona pozwalają ominąć żmudne potęgowanie: w pierwszym podpunkcie skracamy cały nawias drugiego stopnia, a w drugim wyliczamy wyłącznie jeden wskazany wyraz.'
parts:
  - label: 'a) Różnica sześcianów'
    task: 'B = \frac{203^3 - 197^3}{203^2 + 203 \cdot 197 + 197^2}'
    steps:
      - eq: 'B = \frac{203^3 - 197^3}{203^2 + 203 \cdot 197 + 197^2}'
        op: 'Rozkładamy licznik ze wzoru $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$'
        why: 'Dla $a = 203$ i $b = 197$ drugi nawias rozkładu jest identyczny z całym mianownikiem.'
      - eq: 'B = \frac{(203 - 197)(203^2 + 203 \cdot 197 + 197^2)}{203^2 + 203 \cdot 197 + 197^2}'
        op: 'Skracamy wspólny niezerowy czynnik $(203^2 + 203 \cdot 197 + 197^2)$'
        why: 'Mianownik jest sumą trzech liczb dodatnich, więc jest ściśle większy od zera – wolno przez niego skrócić ułamek.'
      - eq: 'B = 203 - 197'
        op: 'Wykonujemy odejmowanie'
    final: 'B = 6'
  - label: 'b) Dwumian Newtona'
    task: '(2x - 1)^5 \longrightarrow \text{współczynnik przy } x^3'
    steps:
      - text: 'We wzorze dwumianowym $(a + b)^5 = \sum_{k=0}^{5} \binom{5}{k} a^{5 - k} b^k$ podstawiamy $a = 2x$ oraz $b = -1$.'
        eq: 'T_k = \binom{5}{k} \cdot (2x)^{5 - k} \cdot (-1)^k'
        op: 'Dobieramy numer $k$ tak, aby wykładnik przy $x$ wynosił $3$'
        why: 'Potęga niewiadomej $x$ pojawia się wyłącznie w czynniku $(2x)^{5 - k}$, więc rozwiązujemy równanie $5 - k = 3$, skąd $k = 2$.'
      - eq: 'T_2 = \binom{5}{2} \cdot (2x)^3 \cdot (-1)^2'
        op: 'Obliczamy symbol Newtona $\binom{5}{2}$ oraz potęgi $(2x)^3$ i $(-1)^2$'
        why: 'Mamy $\binom{5}{2} = \frac{5!}{2! \cdot 3!} = \frac{5 \cdot 4}{2 \cdot 1} = 10$, $(2x)^3 = 2^3 \cdot x^3 = 8x^3$ oraz $(-1)^2 = 1$.'
      - eq: 'T_2 = 10 \cdot 8x^3 \cdot 1 = 80x^3'
        op: 'Odczytujemy liczbę stojącą przy $x^3$'
        why: 'Pytanie dotyczy samego współczynnika liczbowego, czyli liczby $80$ (bez dopisywania $x^3$).'
    final: '\text{współczynnik przy } x^3 \text{ wynosi } 80'
result: 'Wartość ułamka wynosi $B = 6$, a współczynnik przy $x^3$ w rozwinięciu $(2x - 1)^5$ jest równy $80$.'
```

```reveal
title: 'Zadanie 3: Nierówność wielomianowa z punktem izolowanym oraz nierówność wymierna'
prompt: 'Rozwiąż obie nierówności: a) $(x + 2)^2(x - 1)(x - 4) \le 0$, b) $\frac{x + 5}{x - 1} \ge 2$.'
hint: 'W podpunkcie a) sprawdź parzystą krotność pierwiastka $x = -2$ i pamiętaj, że nierówność jest nieostra ($\le 0$). W podpunkcie b) wyznacz najpierw dziedzinę ($x \neq 1$), przenieś $2$ na lewą stronę i dopiero wtedy zamień iloraz na iloczyn.'
idea: 'Oba podpunkty sprawdzają kluczowe zabezpieczenia przed błędami: w wielomianie nie gubimy punktu izolowanego na granicy odbicia, a w wyrażeniu wymiernym nie mnożymy przez mianownik o nieznanym znaku.'
parts:
  - label: 'a) Nierówność wielomianowa'
    task: '(x + 2)^2(x - 1)(x - 4) \le 0'
    steps:
      - text: 'Dziedzina to $D = \mathbb{R}$. Wielomian $W(x) = (x + 2)^2(x - 1)(x - 4)$ jest już w postaci iloczynowej.'
        eq: '\begin{gathered} x_1 = -2 \;(\text{krotność } 2), \qquad x_2 = 1 \;(\text{krotność } 1) \\ x_3 = 4 \;(\text{krotność } 1) \end{gathered}'
        op: 'Ustalamy znak współczynnika wiodącego i rysujemy wykres znaków od prawej'
        why: 'W każdym czynniku przy $x$ stoi $+1$, więc współczynnik przy $x^4$ to $+1 > 0$. Wykres znaków zaczyna się z prawej strony nad osią $OX$.'
      - text: 'Przechodząc od prawej do lewej: nad osią dla $(4;\; +\infty)$, przebicie w $x = 4$ (krotność $1$), pod osią dla $(1;\; 4)$, przebicie w $x = 1$ (krotność $1$), nad osią dla $(-2;\; 1)$, odbicie w $x = -2$ (krotność $2$) i z powrotem nad osią dla $(-\infty;\; -2)$.'
        eq: 'W(x) < 0 \iff x \in (1;\; 4)'
        op: 'Dołączamy wszystkie miejsca zerowe, bo nierówność jest nieostra ($\le 0$)'
        why: 'Dla $x = -2$ mamy $W(-2) = 0 \le 0$, więc liczba $-2$ spełnia nierówność jako punkt izolowany, mimo że po obu stronach $-2$ wielomian przyjmuje wartości dodatnie.'
    final: 'x \in \{-2\} \cup [1;\; 4]'
  - label: 'b) Nierówność wymierna'
    task: '\frac{x + 5}{x - 1} \ge 2'
    steps:
      - text: 'Zaczynamy od dziedziny: mianownik $x - 1 \neq 0 \iff x \neq 1$, czyli $D = \mathbb{R} \setminus \{1\}$.'
        eq: '\frac{x + 5}{x - 1} \ge 2'
        op: 'Odejmujemy $2$ od obu stron nierówności'
        why: 'Nie wolno pomnożyć stronami przez $(x - 1)$, ponieważ nie znamy znaku tego wyrażenia.'
      - eq: '\frac{x + 5}{x - 1} - 2 \ge 0'
        op: 'Sprowadzamy lewą stronę do wspólnego mianownika $(x - 1)$'
        why: 'Zapisujemy liczbę $2$ jako ułamek $\frac{2(x - 1)}{x - 1}$.'
      - eq: '\frac{x + 5 - 2(x - 1)}{x - 1} \ge 0'
        op: 'Wymnażamy nawias w liczniku (uwaga: $-2 \cdot (-1) = +2$) i redukujemy wyrazy podobne'
        why: 'Otrzymujemy $x + 5 - 2x + 2 = -x + 7$.'
      - eq: '\frac{-x + 7}{x - 1} \ge 0'
        op: 'Zamieniamy znak ilorazu na znak iloczynu przy założeniu $x \neq 1$'
        why: 'Dla $x \neq 1$ pomnożenie obu stron przez dodatnią liczbę $(x - 1)^2$ nie zmienia zwrotu nierówności i daje równoważny iloczyn $(-x + 7)(x - 1) \ge 0$.'
      - eq: '(-x + 7)(x - 1) \ge 0 \qquad (x \neq 1)'
        op: 'Odczytujemy pierwiastki $x = 1$ oraz $x = 7$ ze szkicu paraboli o ramionach w dół'
        why: 'Po wymnożeniu przy $x^2$ stoi $(-1) \cdot 1 = -1 < 0$, więc ramiona paraboli są skierowane w dół – iloczyn jest nieujemny między pierwiastkami: $x \in [1;\; 7]$.'
      - eq: 'x \in [1;\; 7] \;\cap\; (\mathbb{R} \setminus \{1\})'
        op: 'Odrzucamy $x = 1$ niezgodne z dziedziną, zostawiamy $x = 7$'
        why: 'Liczba $x = 1$ zeruje mianownik, więc nie należy do dziedziny. Liczba $x = 7$ należy do dziedziny i daje równość $\frac{12}{6} = 2 \ge 2$.'
    final: 'x \in (1;\; 7]'
result: 'W podpunkcie a) rozwiązaniem jest $x \in \{-2\} \cup [1;\; 4]$ (kontrola dla $x = -2$: $0 \le 0$), a w podpunkcie b) przedział prawostronnie domknięty $x \in (1;\; 7]$ (kontrola dla $x = 2$: $\frac{7}{1} = 7 \ge 2$; dla $x = 7$: $\frac{12}{6} = 2 \ge 2$).'
```

```reveal
title: 'Zadanie 4: Nierówność z dwiema wartościami bezwzględnymi metodą przedziałów'
prompt: 'Rozwiąż nierówność $\lvert x + 3 \rvert - \lvert x - 1 \rvert < 2$.'
hint: 'Wyznacz miejsca zerowe wyrażeń pod modułami ($x = -3$ oraz $x = 1$) i podziel oś na trzy przedziały: $(-\infty;\; -3)$, $[-3;\; 1)$ oraz $[1;\; +\infty)$. W każdym przedziale sprawdź oba znaki, weź część wspólną ($\cap$) z założeniem przedziału, a na końcu połącz wyniki sumą ($\cup$).'
idea: 'Dwa punkty graniczne $-3$ oraz $1$ dzielą oś na trzy strefy stałych znaków. W pierwszej strefie powstaje nierówność tożsamościowa, w drugiej zwykła liniowa, a w trzeciej sprzeczna – po zsumowaniu rozwiązań ze wszystkich stref przedziały pięknie się sklejają w jeden.'
parts:
  - label: 'Przedział I: $x \in (-\infty;\; -3)$'
    task: '\lvert x + 3 \rvert - \lvert x - 1 \rvert < 2'
    steps:
      - text: 'Dla $x < -3$ mamy $x + 3 < 0$ oraz $x - 1 < 0$, więc $\lvert x + 3 \rvert = -x - 3$ oraz $\lvert x - 1 \rvert = -x + 1$.'
        eq: '(-x - 3) - (-x + 1) < 2'
        op: 'Opuszczamy nawiasy, pamiętając o zmianie znaków w drugim nawiasie'
        why: 'Znak minus przed nawiasem zamienia $-x + 1$ na $+x - 1$.'
      - eq: '-x - 3 + x - 1 < 2 \iff -4 < 2'
        op: 'Oceniamy otrzymaną nierówność i bierzemy część wspólną z przedziałem I'
        why: 'Nierówność $-4 < 2$ jest zawsze prawdziwa ($x \in \mathbb{R}$). Część wspólna z założeniem $x \in (-\infty;\; -3)$ daje cały ten przedział.'
    final: 'S_1 = (-\infty;\; -3) \cap \mathbb{R} = (-\infty;\; -3)'
  - label: 'Przedział II: $x \in [-3;\; 1)$'
    task: '\lvert x + 3 \rvert - \lvert x - 1 \rvert < 2'
    steps:
      - text: 'Dla $-3 \le x < 1$ mamy $x + 3 \ge 0$ oraz $x - 1 < 0$, więc $\lvert x + 3 \rvert = x + 3$ oraz $\lvert x - 1 \rvert = -x + 1$.'
        eq: '(x + 3) - (-x + 1) < 2'
        op: 'Opuszczamy nawiasy i redukujemy wyrazy podobne'
        why: 'Otrzymujemy $x + 3 + x - 1 = 2x + 2$.'
      - eq: '2x + 2 < 2'
        op: 'Odejmujemy $2$ od obu stron i dzielimy przez dodatnią liczbę $2$'
        why: 'Dzielenie przez $2 > 0$ zachowuje znak nierówności: dostajemy $2x < 0 \iff x < 0$.'
      - eq: 'x < 0'
        op: 'Bierzemy część wspólną wyniku $x \in (-\infty;\; 0)$ z przedziałem II'
        why: 'Obliczenie obowiązuje wyłącznie w przedziale $[-3;\; 1)$, więc przycinamy wynik do tego przedziału.'
    final: 'S_2 = [-3;\; 1) \cap (-\infty;\; 0) = [-3;\; 0)'
  - label: 'Przedział III: $x \in [1;\; +\infty)$'
    task: '\lvert x + 3 \rvert - \lvert x - 1 \rvert < 2'
    steps:
      - text: 'Dla $x \ge 1$ mamy $x + 3 > 0$ oraz $x - 1 \ge 0$, więc $\lvert x + 3 \rvert = x + 3$ oraz $\lvert x - 1 \rvert = x - 1$.'
        eq: '(x + 3) - (x - 1) < 2'
        op: 'Opuszczamy nawiasy ze zmianą znaku w drugim nawiasie'
        why: 'Otrzymujemy $x + 3 - x + 1 = 4$.'
      - eq: '4 < 2'
        op: 'Oceniamy otrzymaną nierówność'
        why: 'Nierówność $4 < 2$ jest fałszywa (sprzeczna), więc w przedziale III nie ma żadnych rozwiązań.'
    final: 'S_3 = [1;\; +\infty) \cap \emptyset = \emptyset'
result: 'Łączymy wyniki ze wszystkich trzech przedziałów **sumą zbiorów**: $S = S_1 \cup S_2 \cup S_3 = (-\infty;\; -3) \cup [-3;\; 0) \cup \emptyset = (-\infty;\; 0)$. Punkt $x = -3$ domyka sklejenie obu przedziałów. Kontrola: dla $x = -1$ mamy $\lvert 2 \rvert - \lvert -2 \rvert = 0 < 2$, a dla $x = 0$ mamy $\lvert 3 \rvert - \lvert -1 \rvert = 2 < 2$ (fałsz – ostro mniejsze!).'
```

```reveal
title: 'Zadanie 5: Nierówność kwadratowa z parametrem oraz dziedzina złożenia funkcji'
prompt: 'a) Wyznacz wszystkie wartości parametru $m \in \mathbb{R}$, dla których nierówność $(m - 2)x^2 - 2(m - 2)x + 3 > 0$ jest spełniona dla każdej liczby rzeczywistej $x$. b) Dla funkcji $f(x) = \frac{1}{x - 3}$ oraz $g(x) = \sqrt{x}$ wyznacz dziedzinę złożenia $(g \circ f)(x)$.'
hint: 'W podpunkcie a) zacznij obowiązkowo od przypadku liniowego $m - 2 = 0$! Dopiero dla $m \neq 2$ zapisz dwa warunki na parabolę leżącą ściśle nad osią $OX$: $a(m) > 0$ oraz $\Delta < 0$. W podpunkcie b) zapisz oba warunki definicji $D_{g \circ f}$: $x \in D_f$ oraz $f(x) \in D_g$.'
idea: 'Podpunkt a) testuje dyscyplinę analizy parametru (przypadek liniowy + przypadek kwadratowy i suma obu przypadków), a podpunkt b) łączy dziedzinę złożenia funkcji z nierównością wymierną.'
parts:
  - label: 'a) Nierówność z parametrem'
    task: '(m - 2)x^2 - 2(m - 2)x + 3 > 0 \quad (\forall\, x \in \mathbb{R})'
    steps:
      - text: 'Przypadek I – przypadek liniowy ($a(m) = 0$, czyli $m - 2 = 0 \iff m = 2$). Podstawiamy $m = 2$ wprost do nierówności:'
        eq: '0 \cdot x^2 - 2 \cdot 0 \cdot x + 3 > 0 \iff 3 > 0'
        op: 'Oceniamy przypadek I i przechodzimy do przypadku II ($m \neq 2$)'
        why: 'Nierówność $3 > 0$ jest prawdziwa dla każdego $x \in \mathbb{R}$, więc $m = 2$ SPEŁNIA warunki zadania! Dla $m \neq 2$ lewa strona jest trójmianem kwadratowym – aby leżał ściśle nad osią $OX$, musi zachodzić jednocześnie $a(m) > 0$ oraz $\Delta < 0$.'
      - eq: 'm - 2 > 0 \qquad \text{oraz} \qquad \Delta < 0'
        op: 'Rozwiązujemy $m - 2 > 0$ oraz podstawiamy $a = m - 2$, $b = -2(m - 2)$, $c = 3$ do wzoru na $\Delta$'
        why: 'Ramiona paraboli muszą być skierowane w górę ($m > 2$), a brak punktów wspólnych z osią $OX$ gwarantuje warunek $\Delta < 0$.'
      - eq: '\begin{gathered} m > 2, \qquad \Delta = \bigl(-2(m - 2)\bigr)^2 - 4(m - 2) \cdot 3 \\ = 4(m - 2)^2 - 12(m - 2) \end{gathered}'
        op: 'Wyłączamy wspólny czynnik $4(m - 2)$ przed nawias w warunku $\Delta < 0$'
        why: 'Wyłączenie czynnika daje od razu postać iloczynową wyróżnika bez rozwijania kwadratu.'
      - eq: '4(m - 2)\bigl((m - 2) - 3\bigr) < 0 \iff 4(m - 2)(m - 5) < 0'
        op: 'Dzielimy obie strony przez dodatnie $4$ i odczytujemy rozwiązanie ze szkicu paraboli'
        why: 'Miejsca zerowe czynników to $m_1 = 2$ i $m_2 = 5$, a ramiona paraboli względem $m$ skierowane są w górę.'
      - eq: '(m - 2)(m - 5) < 0 \iff m \in (2;\; 5)'
        op: 'Wyznaczamy część wspólną warunków $m > 2$ oraz $m \in (2;\; 5)$'
      - eq: 'm \in (2;\; +\infty) \cap (2;\; 5) = (2;\; 5)'
        op: 'Łączymy przypadek I ($m = 2$) oraz przypadek II ($m \in (2;\; 5)$) sumą zbiorów'
        why: 'Oba przypadki są poprawnymi rozwiązaniami zadania – pominięcie $m = 2$ dałoby niepełną odpowiedź $(2;\; 5)$.'
    final: 'm \in \{2\} \cup (2;\; 5) = [2;\; 5)'
  - label: 'b) Dziedzina złożenia $g \circ f$'
    task: 'D_{g \circ f} \quad \text{dla } f(x) = \frac{1}{x - 3},\; g(x) = \sqrt{x}'
    steps:
      - text: 'Wyznaczamy dziedziny funkcji wyjściowych: $D_f = \mathbb{R} \setminus \{3\}$ oraz $D_g = [0;\; +\infty)$.'
        eq: 'x \in D_f \;\text{ oraz }\; f(x) \in D_g'
        op: 'Podstawiamy oba warunki definicji dziedziny złożenia'
        why: 'Najpierw działa $f(x) = \frac{1}{x - 3}$ (mianownik $\neq 0$), a wynik trafia pod pierwiastek w $g$ (musi być $\ge 0$).'
      - eq: 'x \neq 3 \qquad \text{oraz} \qquad \frac{1}{x - 3} \ge 0'
        op: 'Analizujemy znak ułamka $\frac{1}{x - 3}$'
        why: 'Licznik $1$ jest stale dodatni, więc iloraz $\frac{1}{x - 3}$ nigdy nie jest równy $0$ i jest dodatni dokładnie wtedy, gdy mianownik $x - 3$ jest ściśle dodatni.'
      - eq: 'x - 3 > 0 \iff x > 3'
        op: 'Bierzemy część wspólną z warunkiem $x \neq 3$'
        why: 'Każda liczba spełniająca $x > 3$ automatycznie spełnia warunek $x \neq 3$. Uwaga: liczba $3$ pozostaje wyłączona mimo znaku $\ge 0$!'
    final: 'D_{g \circ f} = (3;\; +\infty)'
result: 'W podpunkcie a) szukany zbiór parametru to przedział lewostronnie domknięty $m \in [2;\; 5)$ (dla $m = 5$ nierówność $3(x - 1)^2 > 0$ nie zachodzi dla $x = 1$, bo daje fałszywe zdanie $0 > 0$). W podpunkcie b) dziedzina złożenia wynosi $D_{g \circ f} = (3;\; +\infty)$.'
```

## Sprawdzian diagnostyczny klasy I (część testowa)

Rozwiąż wszystkie osiem pytań bez zaglądania do notatek – każde pytanie sprawdza inny obszar klasy I. Zapisz na końcu liczbę poprawnych odpowiedzi za pierwszym razem.

```quiz
title: 'Sprawdzian klasy I (8 pytań przekrojowych)'
questions:
  - question: 'Ile wynosi dokładna wartość iloczynu $\log_9 8 \cdot \log_2 3$?'
    options:
      - text: '$3$'
        feedback: 'Zwróć uwagę na podstawę pierwszego logarytmu: $9 = 3^2$, więc $\log_2 9 = 2\log_2 3$. Dwójka zostaje w mianowniku!'
      - text: '$\frac{3}{2}$'
        correct: true
      - text: '$\frac{2}{3}$'
        feedback: 'Odwrócono licznik z mianownikiem: $\log_2 8 = 3$ stoi w liczniku, a wykładnik $2$ z $\log_2 9 = 2\log_2 3$ stoi w mianowniku.'
      - text: '$6$'
        feedback: 'Dwójka z $9 = 3^2$ po zamianie podstawy trafia do mianownika, więc dzielimy $3$ przez $2$, a nie mnożymy $3 \cdot 2$.'
    explanation: |
      Zamieniamy podstawę pierwszego logarytmu z $9$ na $2$:

      $$
      \log_9 8 \cdot \log_2 3 = \frac{\log_2 8}{\log_2 9} \cdot \log_2 3
      $$

      Ponieważ $8 = 2^3$ i $9 = 3^2$, mamy $\log_2 8 = 3$ oraz $\log_2 9 = 2\log_2 3$:

      $$
      \frac{3}{2\log_2 3} \cdot \log_2 3 = \frac{3}{2}
      $$
  - question: 'Które z poniższych rozumowań stanowi **poprawny dowód** nierówności $x + \frac{4}{x} \ge 4$ dla każdej liczby rzeczywistej $x > 0$?'
    options:
      - text: 'Podstawiamy $x = 1$ i $x = 2$: otrzymujemy $5 \ge 4$ oraz $4 \ge 4$, więc nierówność jest prawdziwa dla każdego $x > 0$.'
        feedback: 'Sprawdzenie nawet stu konkretnych przykładów nigdy nie jest dowodem nierówności dla nieskończenie wielu liczb!'
      - text: 'Mnożymy obie strony przez $x$ bez sprawdzania jego znaku i otrzymujemy $x^2 + 4 \ge 4x$, co dowodzi nierówności dla każdego $x \neq 0$.'
        feedback: 'Dla ujemnych $x$ (na przykład $x = -1$) nierówność $x + \frac{4}{x} \ge 4$ jest fałszywa ($-5 \ge 4$ to fałsz), ponieważ mnożenie przez ujemne $x$ odwraca znak nierówności.'
      - text: 'Przenosimy $4$ na lewą stronę i podnosimy obie strony do kwadratu: $\left(x + \frac{4}{x} - 4\right)^2 \ge 0$, co kończy dowód.'
        feedback: 'Kwadrat liczby ujemnej też jest nieujemny! Z faktu, że $A^2 \ge 0$, w żaden sposób nie wynika, że $A \ge 0$.'
      - text: 'Ponieważ $x > 0$, mnożymy obie strony równoważnie przez dodatnie $x$ bez zmiany znaku nierówności, przenosimy $4x$ na lewą stronę i zwijamy do prawdziwej nierówności $(x - 2)^2 \ge 0$.'
        correct: true
    explanation: |
      Założenie $x > 0$ pozwala pomnożyć obie strony nierówności przez dodatnią liczbę $x$ bez zmiany zwrotu nierówności:

      $$
      x + \frac{4}{x} \ge 4 \iff x^2 + 4 \ge 4x \iff x^2 - 4x + 4 \ge 0 \iff (x - 2)^2 \ge 0
      $$

      Ostatnia nierówność jest prawdziwa dla każdego $x > 0$, a wszystkie przejścia są równoważne, co kończy dowód.
  - question: 'Ile wynosi współczynnik stojący przy $x^2$ w rozwinięciu potęgi dwumianu $(x - 3)^4$?'
    options:
      - text: '$54$'
        correct: true
      - text: '$-54$'
        feedback: 'Sprawdź parzystość wykładnika przy liczbie $-3$: w wyrazie z $x^2$ stoi $(-3)^2 = +9$, więc współczynnik jest dodatni.'
      - text: '$36$'
        feedback: 'Sprawdź symbol Newtona $\binom{4}{2}$: $\binom{4}{2} = \frac{4 \cdot 3}{2 \cdot 1} = 6$, a nie $4$ ($4 \cdot 9 = 36$).'
      - text: '$18$'
        feedback: 'Liczba $-3$ również podlega podniesieniu do kwadratu: $(-3)^2 = 9$, a nie $3$ ($6 \cdot 3 = 18$).'
    explanation: |
      Ze wzoru dwumianowego Newtona wyraz zawierający $x^2$ w rozwinięciu $(x - 3)^4$ odpowiada wartości $k = 2$:

      $$
      \binom{4}{2} \cdot x^2 \cdot (-3)^2 = 6 \cdot x^2 \cdot 9 = 54x^2
      $$

      Szukany współczynnik wynosi $54$.
  - question: 'Jaki jest zbiór rozwiązań nierówności wielomianowej $(x - 3)^2(x + 1) \le 0$?'
    options:
      - text: '$x \in (-\infty;\; -1]$'
        feedback: 'Zgubiono punkt izolowany! Sprawdź $x = 3$: $(3 - 3)^2(3 + 1) = 0 \le 0$, więc liczba $3$ spełnia tę nierówność.'
      - text: '$x \in (-\infty;\; -1] \cup [3;\; +\infty)$'
        feedback: 'Pierwiastek $x = 3$ ma parzystą krotność $2$, więc wykres odbija się nad osią i dla $x > 3$ wielomian jest dodatni (na przykład dla $x = 4$ wynosi $5 > 0$).'
      - text: '$x \in (-\infty;\; -1] \cup \{3\}$'
        correct: true
      - text: '$x \in [-1;\; 3]$'
        feedback: 'Sprawdź $x = 0 \in [-1;\; 3]$: $(-3)^2 \cdot 1 = 9 > 0$, więc liczby z przedziału $(-1;\; 3)$ nie spełniają nierówności.'
    explanation: |
      Pierwiastki to $x_1 = -1$ (krotność $1$ – przebicie) oraz $x_2 = 3$ (krotność $2$ – odbicie). Współczynnik wiodący wynosi $+1 > 0$, więc wykres startuje z prawej nad osią, odbija się nad osią w punkcie $x = 3$ i przebija pod oś dopiero w punkcie $x = -1$. Część ujemna to $(-\infty;\; -1)$, a po dołączeniu obu miejsc zerowych $-1$ i $3$ otrzymujemy:

      $$
      x \in (-\infty;\; -1] \cup \{3\}
      $$
  - question: 'Jaki jest zbiór rozwiązań nierówności wymiernej $\frac{x - 4}{x + 2} \le 0$?'
    options:
      - text: '$x \in [-2;\; 4]$'
        feedback: 'Liczba $x = -2$ zeruje mianownik ułamka, więc nie należy do dziedziny i nie może znaleźć się w zbiorze rozwiązań!'
      - text: '$x \in (-2;\; 4)$'
        feedback: 'Liczba $x = 4$ zeruje licznik (a mianownik wynosi wtedy $6 \neq 0$), więc dla $x = 4$ ułamek wynosi $0 \le 0$ – prawy koniec należy domknąć.'
      - text: '$x \in (-\infty;\; -2) \cup [4;\; +\infty)$'
        feedback: 'Współczynnik przy $x^2$ w iloczynie $(x - 4)(x + 2)$ jest dodatni, więc iloczyn jest ujemny między pierwiastkami, a nie na zewnątrz.'
      - text: '$x \in (-2;\; 4]$'
        correct: true
    explanation: |
      Dziedziną nierówności jest $D = \mathbb{R} \setminus \{-2\}$. Zamieniamy znak ilorazu na znak iloczynu:

      $$
      (x - 4)(x + 2) \le 0 \qquad (x \neq -2)
      $$

      Parabola z ramionami skierowanymi w górę przyjmuje wartości niedodatnie dla $x \in [-2;\; 4]$. Po wykluczeniu $x = -2$ z dziedziny dostajemy $x \in (-2;\; 4]$.
  - question: 'Rozwiązując nierówność $\lvert x - 2 \rvert + \lvert x + 4 \rvert \ge 8$ metodą przedziałów, w środkowym przedziale $x \in [-4;\; 2)$ opuszczono moduły i otrzymano nierówność $6 \ge 8$. Jaki jest poprawny wniosek?'
    options:
      - text: 'Cała nierówność $\lvert x - 2 \rvert + \lvert x + 4 \rvert \ge 8$ jest sprzeczna i nie ma żadnych rozwiązań.'
        feedback: 'Sprawdź $x = 5$: $\lvert 3 \rvert + \lvert 9 \rvert = 12 \ge 8$! Sprzeczność w jednym przedziale dotyczy wyłącznie tego jednego przedziału.'
      - text: 'W przedziale $[-4;\; 2)$ nie ma żadnych rozwiązań ($S_2 = \emptyset$), ale należy jeszcze rozwiązać nierówność w przedziałach $(-\infty;\; -4)$ oraz $[2;\; +\infty)$.'
        correct: true
      - text: 'Rozwiązaniem w przedziale $[-4;\; 2)$ jest cały przedział $[-4;\; 2)$.'
        feedback: 'Cały przedział otrzymujemy wtedy, gdy wychodzi nierówność prawdziwa (tożsamościowa), a nierówność $6 \ge 8$ jest fałszywa.'
      - text: 'Popełniono błąd w znakach, bo w metodzie przedziałów niewiadoma $x$ nigdy nie może się skrócić.'
        feedback: 'Skrócenie się niewiadomej $x$ w przedziale środkowym jest całkowicie normalne, gdy współczynniki przy $x$ pod modułami są przeciwne po zdjęciu modułów.'
    explanation: |
      W przedziale $[-4;\; 2)$ mamy $x - 2 < 0$ oraz $x + 4 \ge 0$, więc $(-x + 2) + (x + 4) = 6$, co prowadzi do fałszywej nierówności $6 \ge 8$. Oznacza to jedynie, że z przedziału środkowego dostajemy zbiór pusty $S_2 = \emptyset$; pozostałe dwa przedziały dają rozwiązania $x \in (-\infty;\; -5] \cup [3;\; +\infty)$.
  - question: 'Dla jakich wartości parametru $m \in \mathbb{R}$ równanie kwadratowe $x^2 - mx + (m + 3) = 0$ ma **dwa różne pierwiastki dodatnie**?'
    options:
      - text: '$m \in (6;\; +\infty)$'
        correct: true
      - text: '$m \in [6;\; +\infty)$'
        feedback: 'Dla $m = 6$ wyróżnik $\Delta = 0$, więc równanie $(x - 3)^2 = 0$ ma jeden pierwiastek podwójny, a w poleceniu pytano o dwa **różne** pierwiastki!'
      - text: '$m \in (0;\; +\infty)$'
        feedback: 'Warunki Viète''a ($m > 0$ i $m > -3$) nie wystarczają! Pominięto obowiązkowy warunek istnienia dwóch różnych pierwiastków rzeczywistych $\Delta > 0$ (na przykład dla $m = 2$ mamy $\Delta = -16 < 0$).'
      - text: '$m \in (-\infty;\; -2) \cup (6;\; +\infty)$'
        feedback: 'To sam warunek $\Delta > 0$. Dla $m < -2$ suma pierwiastków $x_1 + x_2 = m$ jest ujemna, więc oba pierwiastki nie mogą być dodatnie.'
    explanation: |
      Zapisujemy wszystkie trzy warunki jednocześnie:
      1. Dwa różne pierwiastki rzeczywiste: $\Delta = (-m)^2 - 4(m + 3) = m^2 - 4m - 12 = (m - 6)(m + 2) > 0 \iff m \in (-\infty;\; -2) \cup (6;\; +\infty)$.
      2. Dodatnia suma pierwiastków: $x_1 + x_2 = m > 0$.
      3. Dodatni iloczyn pierwiastków: $x_1 \cdot x_2 = m + 3 > 0 \iff m > -3$.

      Część wspólna wszystkich trzech zbiorów daje $m \in (6;\; +\infty)$.
  - question: 'Dane są funkcje $f(x) = \frac{1}{x + 4}$ oraz $g(x) = \frac{1}{x}$. Który zapis poprawnie określa złożenie $(g \circ f)(x)$ wraz z jego dziedziną?'
    options:
      - text: '$(g \circ f)(x) = x + 4$ dla $x \in \mathbb{R}$'
        feedback: 'To pułapka uproszczonego wzoru! Dla $x = -4$ funkcja wewnętrzna $f(-4) = \frac{1}{-4 + 4}$ nie istnieje, więc $-4$ nie może należeć do dziedziny złożenia.'
      - text: '$(g \circ f)(x) = \frac{1}{x} + 4$ dla $x \in \mathbb{R} \setminus \{0\}$'
        feedback: 'Podstawiono w odwrotnej kolejności (lub dodano $4$ poza ułamkiem). W $g(f(x))$ cały ułamek $\frac{1}{x + 4}$ trafia do mianownika funkcji $g$.'
      - text: '$(g \circ f)(x) = x + 4$ dla $x \in \mathbb{R} \setminus \{-4\}$'
        correct: true
      - text: '$(g \circ f)(x) = x + 4$ dla $x \in \mathbb{R} \setminus \{-4,\; 0\}$'
        feedback: 'Dla $x = 0$ obie funkcje działają poprawnie: $f(0) = \frac{1}{4}$, a następnie $g\left(\frac{1}{4}\right) = 4$. Liczba $0$ należy do dziedziny złożenia.'
    explanation: |
      Wyznaczamy dziedzinę złożenia przed upraszczaniem: $x \in D_f \iff x \neq -4$ oraz $f(x) \in D_g \iff \frac{1}{x + 4} \neq 0$ (spełnione dla każdego $x \neq -4$). Zatem $D_{g \circ f} = \mathbb{R} \setminus \{-4\}$. Dla $x \neq -4$ upraszczamy wzór:

      $$
      (g \circ f)(x) = g\!\left(\frac{1}{x + 4}\right) = \frac{1}{\frac{1}{x + 4}} = x + 4
      $$
```

```callout
kind: podsumowanie
title: Podsumowanie i jak ocenić swój wynik sprawdzianu
text: |
  Policz punkty zdobyte w sprawdzianie testowym przy pierwszej próbie (maksymalnie $8$ punktów):
  - **7–8 punktów:** fundamenty klasy I są bardzo solidne – wszystkie kluczowe założenia i pułapki działają już nawykowo.
  - **5–6 punktów:** dobre opanowanie metod, ale warto utrwalić pojedyncze detale; sprawdź w tabeli siedmiu pułapek konkretne lekcje odpowiadające pytaniom, w których pojawiło się potknięcie.
  - **0–4 punkty:** wróć najpierw do rozdziału 3 ([nierówności z wartością bezwzględną](/lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-z-wartoscia-bezwzgledna-metoda-przedzialow), [nierówności wielomianowe](/lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-wielomianowe-krok-po-kroku), [nierówności wymierne](/lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-wymierne-i-pulapka-mianownika) i [parametr](/lekcja/pp2026-lo-1-matematyka-rozszerzony/nierownosci-kwadratowe-z-parametrem-i-znaki-pierwiastkow)), a przy problemach rachunkowych korzystaj z kart w otwierającej mapie ratunkowej z podstawy.
```
