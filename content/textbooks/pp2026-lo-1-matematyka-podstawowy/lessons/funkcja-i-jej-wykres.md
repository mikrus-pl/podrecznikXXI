---
title: "Funkcja i jej wykres: jak czytać zależność jak mapę?"
requirements: ["V.1", "V.3", "V.4", "V.5", "V.6"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz pojęcie funkcji jako jednoznacznej zależności jednej wielkości od drugiej,
  - odczytasz z wykresu dziedzinę, zbiór wartości, miejsca zerowe, przedziały monotoniczności oraz wartości największą i najmniejszą,
  - zinterpretujesz współczynniki $a$ i $b$ we wzorze funkcji liniowej $f(x) = ax + b$ zarówno na wykresie, jak i w zadaniach praktycznych.
keywords: [funkcja, argument, wartość funkcji, dziedzina, zbiór wartości, miejsce zerowe, monotoniczność, funkcja liniowa, współczynnik kierunkowy]
---

## Funkcja to nie tajemniczy wzór, lecz zależność

Spójrz na wykres temperatury powietrza w ciągu doby w aplikacji pogodowej. Każdej godzinie w ciągu dnia odpowiada dokładnie jedna temperatura. Podobnie każdemu zużytemu gigabajtowi danych odpowiada konkretna kwota na rachunku, a każdej sekundzie lotu rakiety – określona wysokość nad ziemią.

Takie jednoznaczne zależności pozwalają przewidywać koszty, analizować trendy w nauce i finansach oraz opisywać niemal każde zjawisko w fizyce. Matematycy nazywają je **funkcjami**. **Funkcja** jest regułą, która każdemu dozwolonemu wejściu (**argumentowi** $x$) przyporządkowuje **dokładnie jeden** wynik (**wartość funkcji** $f(x)$ albo $y$). Nie musi być zapisana wzorem – bywa tabelą albo wykresem – ale jednemu argumentowi nie wolno przypisać dwóch różnych wyników.

```recap
title: Zanim zaczniesz – trzy rzeczy przydatne przy funkcjach
prompt: W lekcjach o funkcjach regularnie pojawiają się zapisy $f(x)$, przedziały typu $\langle 0; 8 \rangle$ oraz podstawianie liczb. Otwórz kartę, jeśli chcesz je odświeżyć.
tabs:
  - label: Zapis f(x) i symbole
    text: 'Zapis $f(x)$ to **nie** mnożenie $f$ razy $x$, lecz „wartość funkcji $f$ dla argumentu $x$”. Symbol $\in$ oznacza „należy do”, a $\neq$ – „jest różne od”.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
    linkLabel: Otwórz słownik znaków matematycznych
  - label: Przedziały liczbowe
    text: 'Przedział domknięty $\langle a; b \rangle$ zawiera oba krańce ($a \le x \le b$), a otwarty $(a; b)$ – nie zawiera krańców ($a < x < b$). Przy nieskończoności ($+\infty, -\infty$) nawias jest zawsze okrągły.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-i-5
    linkLabel: Wróć do przedziałów liczbowych
  - label: Kolejność działań i podstawianie
    text: 'Gdy obliczasz wartość funkcji ze wzoru, podstawiasz liczbę w miejsce $x$ i liczysz zgodnie z kolejnością działań: nawiasy, potęgi, mnożenie i dzielenie, na końcu dodawanie i odejmowanie.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Wróć do nawiasów i kolejności działań
```

Zależności najczęściej rysujemy w **układzie współrzędnych**, czyli na dwóch prostopadłych osiach liczbowych: poziomej osi $x$ i pionowej osi $y$. Położenie każdego punktu zapisujemy parą liczb – jego **współrzędnymi** $(x, y)$, gdzie pierwsza liczba to położenie w poziomie, a druga to wysokość.

Łatwo sprawdzić, czy narysowana krzywa jest wykresem funkcji: każda pionowa prosta może ją przeciąć co najwyżej w **jednym** punkcie. Okrąg nie jest wykresem funkcji, ponieważ jednemu argumentowi $x$ odpowiadałyby na nim dwa różne punkty (u góry i u dołu).

## Jak czytać wykres funkcji jak mapę?

Gdy patrzysz na wykres funkcji, nie zgaduj. Każdy z sześciu podstawowych elementów czyta się zawsze z konkretnej osi: albo z **poziomej osi $x$** (oś argumentów), albo z **pionowej osi $y$** (oś wartości).

Najpierw poznaj znaczenie wszystkich sześciu pojęć, a zaraz potem sprawdź je na żywym wykresie temperatury z początku lekcji.

```steps
title: Sześć rzeczy, które odczytasz z każdego wykresu
steps:
  - icon: ↔️
    title: Dziedzina ($D$) – czytamy z osi $x$
    text: To zbiór wszystkich argumentów $x$, dla których funkcja istnieje. Wyobraź sobie, że z góry i z dołu świecą lampy rzucające cień wykresu na poziomą oś $x$ – ten cień to **dziedzina**.
  - icon: ↕️
    title: Zbiór wartości ($ZW$) – czytamy z osi $y$
    text: To zbiór wszystkich wysokości $y$, jakie osiąga wykres. Tym razem rzucamy cień wykresu w bok, na pionową oś $y$ – ten cień to **zbiór wartości**.
  - icon: 🎯
    title: Miejsca zerowe – punkty przecięcia z osią $x$
    text: 'To argumenty $x$, dla których wartość funkcji wynosi zero: $f(x) = 0$. Ważny szczegół: **miejscem zerowym jest sama liczba $x$** (np. $x = 3$), a **nie** cały punkt $(3, 0)$.'
  - icon: 📈
    title: Monotoniczność – czytamy zawsze od lewej do prawej
    text: '**Monotoniczność** mówi, czy wykres idzie w górę, w dół, czy poziomo, gdy przesuwasz wzrok z lewej na prawo (wraz ze wzrostem $x$). W górę to funkcja **rosnąca**, w dół – **malejąca**, poziomo – **stała**. Przedziały podajemy z osi $x$.'
  - icon: ➕
    title: Znak funkcji ($f(x) > 0$ lub $f(x) < 0$)
    text: Funkcja ma wartości dodatnie ($f(x) > 0$) dla tych argumentów $x$, dla których wykres leży **nad osią $x$**. Wartości ujemne ($f(x) < 0$) ma tam, gdzie wykres leży **pod osią $x$**.
  - icon: 🏔️
    title: Wartość największa i najmniejsza
    text: 'Na **przedziale domkniętym** (czyli razem z jego krańcami, np. $\langle 0; 24 \rangle$) szukasz najwyższego szczytu i najniższej doliny. Sama wartość to współrzędna $y$, a pytanie „dla jakiego argumentu?” dotyczy współrzędnej $x$.'
done: Mapa wykresu jest jasna!
```

Sprawdź teraz wszystkie sześć odczytów na jednym wykresie temperatury w ciągu doby:

```scene
model: matematyka/wykres-funkcji
title: Wykres temperatury w ciągu doby
caption: Przeciągnij punkt na osi x albo przesuń suwak godziny. Przyciski pokazują, co jeszcze można odczytać z wykresu. Kolor niebieski to odczyty z osi x, fioletowy – z osi y.
height: 520
params: { funkcja: doba }
controls:
  - { id: x, label: Godzina x, type: slider, min: 0, max: 24, step: 0.5, value: 14 }
  - id: pokaz
    label: Pokaż
    type: choice
    value: odczyt
    options:
      - { value: odczyt, label: odczyt }
      - { value: dziedzina, label: dziedzina }
      - { value: zbior, label: zbiór wartości }
      - { value: zera, label: miejsca zerowe }
      - { value: monotonicznosc, label: monotoniczność }
      - { value: znak, label: znak }
      - { value: ekstrema, label: max i min }
steps:
  - title: Najpierw oś x
    text: 'Odczyt zawsze zaczynasz na **poziomej osi $x$**: wybierasz godzinę, np. $x = 14$. Potem idziesz pionowo do wykresu, a stamtąd w bok do osi $y$. O 14:00 było około $7{,}5\text{ °C}$.'
    focus: punkt
    state: { pokaz: odczyt, x: 14 }
  - title: Dziedzina – cień na osi x
    text: 'Wykres zaczyna się o północy i kończy o kolejnej północy. Jego cień na osi $x$ to **dziedzina**: $D = \langle 0; 24 \rangle$.'
    focus: dziedzina
    state: { pokaz: dziedzina }
  - title: Zbiór wartości – cień na osi y
    text: 'Najniżej wykres schodzi do $-2$, najwyżej sięga $8$. Cień na osi $y$ to **zbiór wartości**: $ZW = \langle -2; 8 \rangle$.'
    focus: zbior-wartosci
    state: { pokaz: zbior }
  - title: Miejsca zerowe
    text: 'Wykres przecina oś $x$ o 4:00 i o 9:00. Miejscami zerowymi są **liczby** $4$ i $9$, czyli argumenty, dla których $f(x) = 0$.'
    focus: miejsca-zerowe
    state: { pokaz: zera }
  - title: Monotoniczność – od lewej do prawej
    text: 'Idziesz w prawo: do 6:00 temperatura spada, do 15:00 rośnie, potem znów spada. Przedziały monotoniczności odczytujesz z osi $x$.'
    focus: monotonicznosc
    state: { pokaz: monotonicznosc }
  - title: Znak funkcji
    text: 'Nad osią $x$ wartości są dodatnie, pod nią ujemne. Mróz był tylko między 4:00 a 9:00: $f(x) < 0$ dla $x \in (4; 9)$.'
    focus: znak
    state: { pokaz: znak }
  - title: Wartość największa i najmniejsza
    text: 'Szczyt to $8\text{ °C}$ o 15:00, dolina to $-2\text{ °C}$ o 6:00. Samą wartość czytasz z osi $y$, a godzinę, kiedy wystąpiła, z osi $x$.'
    focus: ekstrema
    state: { pokaz: ekstrema }
parts:
  - id: os-x
    name: Oś x – argumenty
    text: 'Pozioma oś. Tu leżą **argumenty** – w tym przykładzie godziny. Z niej czytasz odpowiedzi na pytania „kiedy?” i „dla jakich $x$?”.'
  - id: os-y
    name: Oś y – wartości
    text: 'Pionowa oś. Tu leżą **wartości funkcji** – w tym przykładzie temperatury. Z niej czytasz odpowiedzi na pytanie „ile?”.'
  - id: wykres
    name: Wykres
    text: Każdy punkt wykresu łączy jeden argument z jego jedyną wartością. Pionowa prosta przetnie go najwyżej raz.
  - id: punkt
    name: Odczyt wartości
    text: 'Najpierw $x$ na osi poziomej, potem pionowo do wykresu, potem w bok do osi $y$. Przeciągnij punkt, żeby sprawdzić inne godziny.'
  - id: dziedzina
    name: Dziedzina
    text: 'Cień wykresu rzucony na oś $x$: wszystkie argumenty, dla których funkcja ma wartość. Tu $D = \langle 0; 24 \rangle$.'
  - id: zbior-wartosci
    name: Zbiór wartości
    text: 'Cień wykresu rzucony na oś $y$: wszystkie wartości, które funkcja przyjmuje. Tu $ZW = \langle -2; 8 \rangle$.'
  - id: miejsca-zerowe
    name: Miejsca zerowe
    text: 'Argumenty, dla których $f(x) = 0$ – tam wykres przecina oś $x$. Tu są to liczby $4$ i $9$.'
  - id: monotonicznosc
    name: Monotoniczność
    text: 'Idąc od lewej do prawej: gdzie wykres się wznosi, funkcja rośnie; gdzie opada – maleje. Przedziały podajemy na osi $x$.'
  - id: znak
    name: Znak funkcji
    text: 'Nad osią $x$ jest $f(x) > 0$, pod osią $f(x) < 0$. Przedziały znaku też czytamy z osi $x$.'
  - id: ekstrema
    name: Wartość największa i najmniejsza
    text: 'Najwyższy szczyt i najniższa dolina. Wartości ($8$ i $-2$) czytamy z osi $y$, a argumenty ($15$ i $6$) – z osi $x$.'
```

```callout
kind: zapamietaj
title: Złota zasada dwóch osi
text: 'Gdy pytanie dotyczy **kiedy / dla jakich argumentów** (dziedzina, miejsca zerowe, przedziały monotoniczności, przedziały dodatnich wartości), odpowiedź zawsze odczytujesz z **poziomej osi $x$**. Gdy pytanie dotyczy **ile wynosi funkcja** (zbiór wartości, wartość największa i najmniejsza), odpowiedź odczytujesz z **pionowej osi $y$**.'
```

## Najprostsza i najważniejsza funkcja: funkcja liniowa

Kiedy jedna wielkość zmienia się w **stałym tempie** wraz ze wzrostem drugiej, opisuje ją **funkcja liniowa**:

$$
f(x) = ax + b
$$

Wykresem każdej funkcji liniowej jest **linia prosta**. Stałe liczby we wzorze nazywamy **współczynnikami** – obie liczby ($a$ oraz $b$) mają konkretne znaczenie:

- **Współczynnik kierunkowy $a$** (liczba przy $x$) mówi, **o ile zmienia się wartość funkcji, gdy argument $x$ wzrośnie o $1$**. Określa tempo zmiany i nachylenie prostej: gdy $a > 0$, funkcja jest **rosnąca**; gdy $a < 0$, jest **malejąca**; gdy $a = 0$, jest **stała** ($f(x) = b$).

- **Wyraz wolny $b$** (liczba bez $x$) to wartość początkowa dla $x = 0$, bo $f(0) = a \cdot 0 + b = b$. Na wykresie wskazuje punkt przecięcia prostej z pionową osią $y$: punkt $(0, b)$.

```scene
model: matematyka/wykres-funkcji
title: Prosta f(x) = ax + b na suwakach
caption: Zmieniaj a i b i obserwuj prostą. Schodek pokazuje, o ile rośnie wartość, gdy x rośnie o 1. Punkt na osi x możesz przeciągać.
height: 520
params: { funkcja: liniowa }
controls:
  - { id: a, label: a – nachylenie, type: slider, min: -3, max: 3, step: 0.5, value: 1 }
  - { id: b, label: b – wartość na starcie, type: slider, min: -6, max: 6, step: 1, value: 0 }
  - { id: x, label: Argument x, type: slider, min: -6, max: 6, step: 0.5, value: 2 }
steps:
  - title: Najprostsza prosta
    text: 'Dla $a = 1$ i $b = 0$ mamy $f(x) = x$. Wartość jest zawsze równa argumentowi: dla $x = 2$ jest $f(2) = 2$.'
    focus: wykres
    state: { a: 1, b: 0, x: 2 }
  - title: Wyraz wolny b
    text: 'Zmieniamy $b$ na $1$. Cała prosta przesuwa się w górę i przecina oś $y$ w punkcie $(0, 1)$. To wartość „na starcie”, dla $x = 0$.'
    focus: wyraz-wolny
    state: { a: 1, b: 1 }
  - title: Współczynnik a – schodek
    text: 'Zrób krok o $1$ w prawo. Prosta podniesie się wtedy dokładnie o $a$. Dla $a = 2$ każdy krok w prawo to $2$ w górę.'
    focus: schodek
    state: { a: 2, b: 1 }
  - title: Ujemne a
    text: 'Dla $a = -1{,}5$ krok w prawo oznacza $1{,}5$ w dół. Prosta opada, więc funkcja jest malejąca.'
    focus: schodek
    state: { a: -1.5, b: 1 }
  - title: Gdy a = 0
    text: 'Krok w prawo niczego nie zmienia. Prosta jest pozioma, a funkcja stała: $f(x) = b$.'
    focus: wykres
    state: { a: 0, b: 1 }
  - title: Miejsce zerowe
    text: 'Dla $f(x) = 2x - 6$ prosta przecina oś $x$ w punkcie $x_0 = 3$. Wzór daje to samo: $x_0 = -\frac{b}{a} = -\frac{-6}{2} = 3$.'
    focus: miejsca-zerowe
    state: { a: 2, b: -6, x: 3 }
parts:
  - id: wykres
    name: Prosta
    text: 'Wykres funkcji liniowej. Ma stałe tempo zmian, dlatego jest prostą, a nie krzywą.'
  - id: wyraz-wolny
    name: Punkt (0, b)
    text: 'Tu prosta przecina oś $y$. Wartość funkcji dla $x = 0$ to dokładnie $b$.'
  - id: schodek
    name: 'Schodek: +1 w prawo, +a w górę'
    text: 'Gdy argument rośnie o $1$, wartość zmienia się o $a$. Dodatnie $a$ – w górę, ujemne – w dół, zero – poziomo.'
  - id: miejsca-zerowe
    name: Miejsce zerowe
    text: 'Argument, dla którego $f(x) = 0$. Dla $a \neq 0$ jest dokładnie jedno: $x_0 = -\frac{b}{a}$.'
  - id: punkt
    name: Odczyt wartości
    text: 'Wybierz $x$ na osi poziomej, idź do prostej i w bok do osi $y$ – tam jest $f(x)$.'
  - id: os-x
    name: Oś x
    text: Oś argumentów.
  - id: os-y
    name: Oś y
    text: Oś wartości.
```

Wyobraź sobie wypożyczalnię hulajnóg: opłata startowa za odblokowanie wynosi $4\text{ zł}$, a każda minuta jazdy kosztuje $0{,}80\text{ zł}$. Całkowity koszt przejazdu po $x$ minutach wyraża funkcja liniowa:

$$
K(x) = 0{,}8x + 4
$$

Od razu widać znaczenie obu liczb bez rysowania. Wyraz wolny $b = 4$ to koszt na starcie (w minucie $x = 0$), a współczynnik $a = 0{,}8$ mówi, że każda minuta podnosi rachunek o $0{,}80\text{ zł}$.

```callout
kind: wskazowka
title: Jak błyskawicznie znaleźć miejsce zerowe funkcji liniowej?
text: |
  Wystarczy rozwiązać równanie $ax + b = 0$. Dla $a \neq 0$ otrzymujemy dokładnie jedno miejsce zerowe:

  $$
  x_0 = -\frac{b}{a}
  $$

  Wykres przecina wtedy oś $x$ w punkcie $(x_0, 0)$, a oś $y$ w punkcie $(0, b)$.
```

```derivation
title: 'Przykład – miejsce zerowe funkcji liniowej'
intro: 'Funkcja $f(x) = 2x - 6$. Szukamy jej miejsca zerowego i punktów, w których wykres przecina osie układu współrzędnych.'
task: '2x - 6 = 0'
idea: 'Miejsce zerowe to argument, dla którego wartość funkcji wynosi $0$ – w tym miejscu wykres przecina oś $x$. Przyrównujemy więc wzór do zera i rozwiązujemy równanie jak na wadze: co robimy z jedną stroną, robimy też z drugą.'
steps:
  - eq: '2x - 6 = 0'
    op: 'Dodajemy $6$ do obu stron'
    why: 'Dodanie $6$ kasuje odejmowanie $6$ po lewej stronie. Robimy to po obu stronach, więc równość zostaje zachowana, a po lewej zostaje samo $2x$.'
  - eq: '2x = 6'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Dwa razy $x$ to $6$, więc jedno $x$ to połowa z $6$. Obie strony wolno dzielić przez każdą liczbę różną od zera.'
final: 'x_0 = 3'
result: 'Wykres przecina oś $x$ w punkcie $(3, 0)$, a oś $y$ w punkcie $(0, -6)$ – bo $f(0) = 2 \cdot 0 - 6 = -6$.'
```

## Dopasuj pojęcia i rozwiąż zadania

```match
title: Z której osi odczytujesz odpowiedź?
pairs:
  - { left: 'dziedzina funkcji', right: 'zbiór wszystkich argumentów na osi x' }
  - { left: 'zbiór wartości funkcji', right: 'zbiór wszystkich wyników na osi y' }
  - { left: 'miejsce zerowe', right: 'argument x, dla którego wykres przecina oś x' }
  - { left: 'wartość największa w przedziale', right: 'największa współrzędna y osiągana przez wykres' }
```

```reveal
title: 'Zadanie 1: Wyznaczenie wzoru funkcji liniowej z dwóch punktów'
prompt: 'Wykres pewnej funkcji liniowej $f(x) = ax + b$ przechodzi przez punkty $A = (0, 5)$ oraz $B = (2, 1)$. Wyznacz wzór tej funkcji, jej miejsce zerowe oraz określ, czy jest rosnąca, czy malejąca.'
hint: 'Punkt $A = (0, 5)$ od razu daje wyraz wolny $b$. Następnie wstaw współrzędne punktu $B$ do wzoru, aby wyliczyć współczynnik $a$.'
parts:
  - label: 'a) wzór funkcji'
    task: 'f(x) = ax + b'
    idea: 'Punkt leżący na wykresie spełnia wzór funkcji: jego współrzędne wstawiamy za $x$ i za $f(x)$. Punkt $A$ leży na osi $y$, więc od razu daje $b$; punkt $B$ daje potem równanie z jedną niewiadomą $a$.'
    steps:
      - eq: 'f(0) = a \cdot 0 + b = b'
        op: 'Punkt $A = (0, 5)$ mówi, że $f(0) = 5$'
        why: 'Dla $x = 0$ składnik $ax$ znika, bo cokolwiek razy zero daje zero. Wyraz wolny $b$ to więc wartość funkcji w zerze – wysokość, na której wykres przecina oś $y$.'
      - eq: 'b = 5'
        op: 'Wstawiamy $b = 5$ do wzoru'
      - eq: 'f(x) = ax + 5'
        op: 'Wstawiamy współrzędne punktu $B = (2, 1)$: $x = 2$ i $f(2) = 1$'
        why: 'Punkt $B$ leży na wykresie, więc jego współrzędne spełniają wzór – dostajemy równanie, w którym jedyną niewiadomą jest $a$.'
      - eq: '1 = 2a + 5'
        op: 'Odejmujemy $5$ od obu stron'
        why: 'Zdejmujemy po $5$ z obu szalek wagi – równowaga zostaje, a po prawej zostaje samo $2a$.'
      - eq: '-4 = 2a'
        op: 'Dzielimy obie strony przez $2$'
        why: 'Dwa razy $a$ to $-4$, więc jedno $a$ to połowa z $-4$.'
      - eq: 'a = -2'
        op: 'Wstawiamy $a = -2$ do wzoru'
    final: 'f(x) = -2x + 5'
  - label: 'b) rosnąca czy malejąca?'
    steps:
      - eq: 'a = -2 < 0'
        op: 'Znak $a$ mówi, w którą stronę idzie wykres'
        why: '$a$ to zmiana wartości funkcji, gdy $x$ rośnie o $1$. Tu przy każdym kroku w prawo wartość spada o $2$: $f(0) = 5$, $f(1) = 3$, $f(2) = 1$.'
    final: 'f \text{ jest malejąca}'
  - label: 'c) miejsce zerowe'
    task: '-2x + 5 = 0'
    idea: 'Miejsce zerowe to argument, dla którego $f(x) = 0$ – przyrównujemy wzór do zera.'
    steps:
      - eq: '-2x + 5 = 0'
        op: 'Dodajemy $2x$ do obu stron'
        why: 'Dodajemy to samo po obu stronach, więc równość się nie psuje. Wyraz z $x$ ląduje po prawej z dodatnim współczynnikiem – mniej okazji do pomyłki ze znakiem.'
      - eq: '5 = 2x'
        op: 'Dzielimy obie strony przez $2$'
        why: 'Dwa razy $x$ to $5$, więc jedno $x$ to połowa z $5$.'
    final: 'x_0 = 2{,}5'
```

```reveal
title: 'Zadanie 2: Zbiornik z wodą'
prompt: 'W zbiorniku znajduje się $120\text{ litrów}$ wody. Po otwarciu zaworu co minutę wypływa z niego dokładnie $15\text{ litrów}$ wody. Zapisz wzór funkcji $V(t)$ opisującej objętość wody po $t$ minutach, podaj dziedzinę wynikającą z treści zadania i oblicz, po ilu minutach zbiornik będzie pusty.'
hint: 'Objętość maleje o $15$ w każdej minucie, więc współczynnik kierunkowy jest ujemny. Pamiętaj, że czas nie może być ujemny, a objętość wody nie może spaść poniżej zera.'
idea: 'Woda ubywa w stałym tempie, więc objętość jest funkcją liniową czasu: $V(t) = at + b$, gdzie $b$ to stan na początku, a $a$ – zmiana w ciągu jednej minuty.'
parts:
  - label: 'a) wzór funkcji'
    task: 'V(t) = at + b'
    steps:
      - eq: 'V(t) = at + b'
        op: 'Odczytujemy $b = 120$ i $a = -15$ z treści'
        why: 'W chwili $t = 0$ składnik $at$ znika, więc $b$ to objętość na początku: $120\text{ l}$. Co minutę ubywa $15\text{ l}$, więc po $t$ minutach ubyło $15t$ litrów – ubywanie to minus, stąd $a = -15$.'
    final: 'V(t) = -15t + 120'
  - label: 'b) kiedy zbiornik będzie pusty?'
    task: '-15t + 120 = 0'
    idea: 'Pusty zbiornik to objętość $0$ – szukamy miejsca zerowego funkcji $V$.'
    steps:
      - eq: '-15t + 120 = 0'
        op: 'Dodajemy $15t$ do obu stron'
        why: 'To samo dodane po obu stronach nie psuje równości, a wyraz z $t$ przechodzi na prawą stronę już bez minusa.'
      - eq: '120 = 15t'
        op: 'Dzielimy obie strony przez $15$'
        why: 'Pytamy, ile razy porcja $15\text{ l}$ mieści się w $120\text{ l}$ – tyle minut potrzeba, żeby wypłynęła cała woda.'
    final: 't = 8 \text{ min}'
  - label: 'c) dziedzina i zbiór wartości'
    steps:
      - eq: 't \ge 0 \quad \text{i} \quad t \le 8'
        op: 'Zapisujemy warunki jako przedział'
        why: 'Czas liczymy od otwarcia zaworu, więc $t \ge 0$. Po $8$ minutach zbiornik jest pusty – dalej wzór dawałby ujemną objętość, a takiej nie ma. Obie granice wchodzą, więc nawiasy są ostre.'
      - eq: 'D = \langle 0; 8 \rangle'
        op: 'Wartości: od $V(8) = 0$ do $V(0) = 120$'
        why: 'Funkcja jest malejąca, więc największą wartość ma na początku, a najmniejszą na końcu dziedziny. Pomiędzy przyjmuje każdą wartość pośrednią.'
    final: 'D = \langle 0; 8 \rangle, \quad ZW = \langle 0; 120 \rangle'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Funkcja liniowa ma wzór $f(x) = -3x + 12$. Które zdanie jest prawdziwe?'
    options:
      - text: Funkcja jest malejąca, jej miejsce zerowe wynosi $4$, a wykres przecina oś $y$ w punkcie $(0, 12)$.
        correct: true
      - text: Funkcja jest rosnąca, bo wyraz wolny $12$ jest dodatni.
        feedback: O tym, czy funkcja liniowa rośnie czy maleje, decyduje wyłącznie współczynnik $a$ przy $x$. Tutaj $a = -3 < 0$, więc funkcja jest malejąca.
      - text: Miejsce zerowe tej funkcji wynosi $12$.
        feedback: '$12$ to wartość funkcji dla $x = 0$. Miejsce zerowe spełnia równanie $-3x + 12 = 0$, czyli $x = 4$.'
  - question: 'Dla funkcji $f(x) = 2x - 5$ na przedziale domkniętym $\langle -1; 4 \rangle$ wartość największa wynosi:'
    options:
      - text: '$3$ (przyjmowana dla argumentu $x = 4$)'
        correct: true
      - text: '$4$'
        feedback: '$4$ to argument na osi $x$, dla którego funkcja osiąga maksimum. Po podstawieniu $x = 4$ otrzymujemy wartość $f(4) = 3$.'
      - text: '$-7$'
        feedback: '$-7$ to wartość najmniejsza na tym przedziale ($f(-1) = -7$).'
  - question: 'Dla jakich argumentów funkcja liniowa $f(x) = 2x - 6$ przyjmuje wartości dodatnie ($f(x) > 0$)?'
    options:
      - text: 'dla $x \in (3; +\infty)$'
        correct: true
      - text: 'dla $x \in (-\infty; 3)$'
        feedback: 'Funkcja ma dodatni współczynnik $a = 2$, więc rośnie i przekracza oś $x$ w punkcie $x = 3$. Nad osią $x$ leży na prawo od $3$.'
      - text: 'dla $x \in \langle 3; +\infty)$'
        feedback: 'Dla samego $x = 3$ wartość funkcji wynosi $0$, a zero nie jest liczbą dodatnią. Przedział musi być otwarty przy $3$.'
  - question: 'Która zależność **nie jest** funkcją?'
    options:
      - text: przyporządkowanie każdej osobie w klasie wszystkich jej znajomych w tej klasie
        correct: true
      - text: przyporządkowanie każdej osobie w klasie jej daty urodzenia
        feedback: Każda osoba ma dokładnie jedną datę urodzenia, więc to przyporządkowanie jest funkcją (nawet jeśli dwie osoby urodziły się tego samego dnia).
      - text: przyporządkowanie każdej liczbie rzeczywistej jej kwadratu
        feedback: Każda liczba ma dokładnie jeden kwadrat, więc to jest funkcja.
    explanation: Warunek funkcji wymaga, aby każdemu argumentowi przyporządkowana była dokładnie jedna wartość. Jedna osoba może mieć wielu znajomych, więc nie jest to funkcja.
```

## Podsumowanie

- **Funkcja** przyporządkowuje każdemu argumentowi $x$ z dziedziny **dokładnie jedną** wartość $f(x)$.
- Z poziomej osi $x$ odczytujemy dziedzinę, miejsca zerowe, monotoniczność i znak funkcji; z pionowej osi $y$ – zbiór wartości oraz wartość największą i najmniejszą.

- **Funkcja liniowa** $f(x) = ax + b$ opisuje stałe tempo zmiany: współczynnik $a$ wyznacza nachylenie i monotoniczność prostej, a wyraz wolny $b$ – punkt przecięcia z osią $y$.
- Wykres funkcji liniowej przecina oś $x$ w miejscu zerowym $x_0 = -\frac{b}{a}$ (dla $a \neq 0$).
