---
title: 'Nierówności i równania liniowe z parametrem: dzielenie przez wyrażenie z parametrem bez gubienia przypadków'
requirements: ["III.5"]
minutes: 45
status: recenzja
goals:
  - odróżnisz rolę niewiadomej od roli parametru oraz uporządkujesz równanie lub nierówność liniową do postaci z wyodrębnionym współczynnikiem przy niewiadomej,
  - przeprowadzisz pełną dyskusję rozwiązań równania liniowego z parametrem bez dzielenia przez zero i bez gubienia przypadków szczególnych,
  - podzielisz oś parametru na trzy obszary znaków współczynnika przy niewiadomej i bezbłędnie rozwiążesz nierówność liniową z parametrem,
  - wyznaczysz wartości parametru, dla których nierówność liniowa jest sprzeczna lub tożsamościowa.
keywords: [nierówność z parametrem, równanie z parametrem, parametr, niewiadoma, dyskusja rozwiązań, nierówność sprzeczna, nierówność tożsamościowa, odwracanie znaku nierówności]
---

## Pokrętło parametru – dlaczego jedna nierówność to cała rodzina zadań?

W zwykłej nierówności liniowej występuje jedna litera $x$ – **niewiadoma**, czyli wszystkie liczby, dla których nierówność jest prawdziwa. Gdy w zapisie pojawia się druga litera, najczęściej $m$ (czasem $a$, $k$ lub $p$), pełni ona zupełnie inną rolę. Litera $m$ jest **parametrem**, czyli pokrętłem sterującym współczynnikami zadania. Najpierw ktoś ustawia pokrętło $m$ na jedną konkretną liczbę rzeczywistą, a dopiero potem rozwiązujesz powstałą nierówność względem niewiadomej $x$.

Przekonaj się, jak drastycznie zmienia się zbiór rozwiązań jednej nierówności przy trzech różnych ustawieniach pokrętła $m$:

$$
(m - 2)x > 6
$$

```scene
model: matematyka/nierownosc-liniowa-z-parametrem
title: Pokrętło m obraca prostą
caption: 'Lewa strona $(m - 2)x$ to biała prosta przez początek układu, prawa strona – fioletowa pozioma prosta. Rozwiązania to te $x$, dla których biała prosta leży nad fioletową (zielony kawałek i półprosta na osi $x$). Parametr $m$ zmieniasz suwakiem albo przeciągając trójkąt po osi $m$ pod wykresem.'
height: 480
params: { przyklad: wstep, m: 5 }
controls:
  - id: przyklad
    label: Nierówność
    type: choice
    value: wstep
    options: [{ value: wstep, label: '(m − 2)x > 6' }, { value: przyklad1, label: 'przykład 1' }, { value: przyklad2, label: 'przykład 2' }, { value: przyklad3, label: 'przykład 3' }]
  - { id: m, label: Parametr m, type: slider, min: -4, max: 6, step: 0.5, value: 5 }
steps:
  - title: 'm = 5: prosta rośnie'
    text: 'Dla $m = 5$ nierówność to $3x > 6$. Lewa strona $y = 3x$ rośnie, więc nad prostą $y = 6$ leży na prawo od punktu przecięcia: $x > 2$.'
    state: { przyklad: wstep, m: 5 }
  - title: 'm = 0: prosta opada'
    text: 'Dla $m = 0$ zostaje $-2x > 6$. Współczynnik $-2$ jest ujemny, więc prosta opada i jest nad $y = 6$ **na lewo** od punktu przecięcia: $x < -3$. Dlatego przy dzieleniu przez $-2$ znak się odwraca.'
    state: { przyklad: wstep, m: 0 }
  - title: 'm = 2: prosta kładzie się na osi'
    text: 'Dla $m = 2$ współczynnik przy $x$ jest zerem: $0 \cdot x > 6$, czyli $0 > 6$. Lewa strona to cała oś $x$, a ta nigdzie nie wychodzi nad $y = 6$. Zbiór rozwiązań jest pusty.'
    state: { przyklad: wstep, m: 2 }
  - title: Trzy przypadki na osi m
    text: 'Oś pod wykresem to oś parametru. Dla $m > 2$ współczynnik $m - 2$ jest dodatni, dla $m < 2$ – ujemny, w $m = 2$ równy zeru. Przeciągnij trójkąt po osi $m$ i zobacz, kiedy półprosta zmienia kierunek.'
    focus: os-parametru
    state: { przyklad: wstep, m: 3.5 }
  - title: 'Współczynnik m² − 4'
    text: 'W przykładzie 2 współczynnik $m^2 - 4$ zeruje się w dwóch miejscach, $-2$ i $2$, i jest ujemny między nimi. Dla $m = 0$ mamy $-4x \le 2$: prosta opada, więc $x \ge -\frac{1}{2}$.'
    state: { przyklad: przyklad2, m: 0 }
  - title: 'm = −2: cała oś'
    text: 'Dla $m = -2$ obie strony są zerem: $0 \cdot x \le 0$. Biała prosta leży na fioletowej, a nierówność nieostra przyjmuje równość – każde $x$ jest rozwiązaniem.'
    state: { przyklad: przyklad2, m: -2 }
  - title: Twoja kolej
    text: 'Wybierz przykład 3: $(2m - 6)x > m^2 - 9$. Znajdź na osi $m$ wartość, dla której nierówność jest sprzeczna, i sprawdź na wykresie, dlaczego żadne $x$ jej nie spełnia.'
    state: { przyklad: wstep, m: 5 }
parts:
  - id: lewa
    name: Lewa strona
    text: 'Prosta $y = A(m) \cdot x$ przez początek układu. Jej nachylenie to współczynnik przy $x$.'
  - id: prawa
    name: Prawa strona
    text: 'Pozioma prosta $y = B(m)$.'
  - id: przeciecie
    name: Punkt przecięcia
    text: 'Tu obie strony są równe – to kraniec zbioru rozwiązań, $x = \frac{B(m)}{A(m)}$.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Półprosta na osi $x$ (w prawo albo w lewo), cała oś albo nic.'
  - id: os-parametru
    name: Oś parametru m
    text: 'Przedziały, w których współczynnik przy $x$ jest dodatni i ujemny, oraz miejsca zerowe współczynnika. Pełne kółko – tam $x \in \mathbb{R}$, puste różowe – $x \in \emptyset$.'
  - id: opis
    name: Rachunek dla bieżącego m
    text: 'Nierówność po podstawieniu $m$, znak współczynnika i zbiór rozwiązań.'
```

- **Ustawienie $m = 5$:** współczynnik przy $x$ wynosi $5 - 2 = 3$. Dostajesz nierówność $3x > 6$. Po podzieleniu obu stron przez dodatnią liczbę $3$ otrzymujesz półprostą skierowaną w prawo: $x > 2$, czyli $x \in (2;\; +\infty)$.
- **Ustawienie $m = 0$:** współczynnik przy $x$ wynosi $0 - 2 = -2$. Dostajesz nierówność $-2x > 6$. Tym razem dzielisz obie strony przez **ujemną** liczbę $-2$, więc znak nierówności się odwraca i otrzymujesz półprostą skierowaną w lewo: $x < -3$, czyli $x \in (-\infty;\; -3)$.
- **Ustawienie $m = 2$:** współczynnik przy $x$ wynosi $2 - 2 = 0$. Nierówność zamienia się w $0 \cdot x > 6$, czyli $0 > 6$. To zdanie jest fałszywe dla każdej liczby $x$, więc zbiór rozwiązań znika całkowicie: $x \in \emptyset$!

Gdyby ktoś bez namysłu podzielił wyjściową nierówność $(m - 2)x > 6$ przez $(m - 2)$ i zapisał $x > \frac{6}{m - 2}$, popełniłby dwa błędy naraz: dla $m < 2$ zgubiłby odwrócenie znaku nierówności, a dla $m = 2$ podzieliłby przez zero! Zanim podzielisz nierówność $A(m) \cdot x > B(m)$ przez współczynnik $A(m)$, **musisz najpierw rozstrzygnąć znak liczby $A(m)$**.

```recap
title: Zanim zaczniesz – przypomnij sobie cztery narzędzia z zakresu podstawowego
prompt: Otwórz wybraną kartę, jeśli chcesz szybko odświeżyć znaczenie liter we wzorach, regułę odwracania znaku nierówności albo nierówności sprzeczne i tożsamościowe.
tabs:
  - label: Niewiadoma a parametr
    text: 'W zadaniu z parametrem $m$ niewiadomą pozostaje $x$ – szukasz zbioru liczb $x$ spełniających nierówność, a wynik podajesz w zależności od wartości pokrętła $m$. Litera $m$ jest ustalona w trakcie jednego rozwiązania.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
    linkLabel: Otwórz lekcję o znakach i literach we wzorach
  - label: Nierówności liniowe i przedziały
    text: 'Dodawanie i odejmowanie tej samej liczby oraz mnożenie lub dzielenie przez liczbę dodatnią nie zmienia znaku nierówności. Mnożenie lub dzielenie przez liczbę ujemną odwraca znak nierówności. W całej lekcji zapis $[a;\; b]$ oznacza przedział domknięty (równoważny z $\langle a;\; b \rangle$), a $(a;\; b)$ przedział otwarty.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Otwórz lekcję o nierównościach liniowych
  - label: Sprzeczne i tożsamościowe
    text: 'Gdy po redukcji zniknie niewiadoma $x$, oceniasz prawdziwość samego zdania liczbowego: zdanie prawdziwe (np. $0 \ge 0$, $0 > -2$) oznacza zbiór rozwiązań $x \in \mathbb{R}$, a zdanie fałszywe (np. $0 > 0$, $0 \ge 5$) oznacza brak rozwiązań $x \in \emptyset$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/rownania-sprzeczne-i-tozsamosciowe
    linkLabel: Otwórz lekcję o równaniach i nierównościach szczególnych
  - label: Różnica kwadratów
    text: 'Gdy współczynnik przy $x$ ma postać $m^2 - c^2$, rozkład $a^2 - b^2 = (a - b)(a + b)$ pozwala natychmiast znaleźć wszystkie zera współczynnika oraz skrócić ułamek po dzieleniu.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
```

## Dlaczego znak nierówności się odwraca? Zobacz to na osi liczbowej

Cała różnica między równaniem liniowym a nierównością liniową z parametrem wynika z jednej geometrycznej własności osi liczbowej: pomnożenie wszystkich liczb przez liczbę ujemną odbija całą oś względem zera jak w lustrze. Liczba, która stała po prawej stronie (większa), po odbiciu ląduje po lewej stronie (staje się mniejsza). Przejdź przez kroki sceny, aby utrwalić tę zasadę.

```scene
model: matematyka/dwie-proste
title: Dlaczego znak się odwraca?
caption: 'Najpierw zobacz, co mnożenie przez −1 robi z osią liczbową, potem rozwiąż nierówność ze wstępu dla $m = 0$ i $m = 5$. Punkt próbny przeciągasz po osi (albo suwakiem x).'
height: 460
params: { tryb: nierownosc }
controls:
  - id: tryb
    label: Widok
    type: choice
    value: nierownosc
    options:
      - { value: lustro, label: 'mnożenie przez −1' }
      - { value: nierownosc, label: nierówność }
  - id: przyklad
    label: Nierówność
    type: choice
    value: '-2x>6'
    options:
      - { value: '-2x>6', label: '−2x > 6 (m = 0)' }
      - { value: '3x>6', label: '3x > 6 (m = 5)' }
  - { id: etap, label: Etap, type: slider, min: 0, max: 2, step: 1, value: 2 }
  - { id: x, label: 'Punkt próbny x', type: slider, min: -7, max: 7, step: 0.5, value: 1 }
steps:
  - title: Większa leży na prawo
    text: 'Na osi $2 < 5$: dwójka leży na lewo od piątki.'
    state: { tryb: lustro, etap: 0 }
  - title: Mnożymy przez −1
    text: 'Każda liczba przechodzi na drugą stronę zera. Teraz $-2$ leży **na prawo** od $-5$, więc $-2 > -5$. Kolejność się zamieniła – dlatego zamienia się znak nierówności.'
    state: { tryb: lustro, etap: 1 }
  - title: Najpierw próbujemy
    text: 'Nierówność ze wstępu dla $m = 0$: $-2x > 6$. Dla $x = -5$ lewa strona to $10$, a $10 > 6$ – prawda. Przesuń punkt w prawo: od pewnego miejsca robi się fałsz.'
    state: { tryb: nierownosc, przyklad: '-2x>6', etap: 0, x: -5 }
  - title: Dzielimy przez −2
    text: 'Dzielimy przez liczbę **ujemną**, więc $>$ zmienia się w $<$: $x < -3$. Rozwiązania to półprosta od $-3$ w lewo; puste kółko, bo dla $x = -3$ wychodzi $6 > 6$ – fałsz.'
    state: { tryb: nierownosc, przyklad: '-2x>6', etap: 2, x: -5 }
  - title: Twoja kolej
    text: 'Dla $m = 5$ nierówność ma postać $3x > 6$. Przesuwaj punkt i znajdź granicę zbioru rozwiązań, a potem suwakiem „Etap” sprawdź, czy znak się odwraca.'
    state: { tryb: nierownosc, przyklad: '3x>6', etap: 0, x: 0 }
parts:
  - id: nierownosc
    name: Zapis nierówności
    text: 'Kolejne kroki rozwiązania. Odejmowanie i dodawanie nie zmienia znaku, dzielenie przez liczbę ujemną – odwraca go.'
  - id: punkt-probny
    name: Punkt próbny
    text: 'Podstawia swoje $x$ do wyjściowej nierówności. Zielony – nierówność prawdziwa, różowy – fałszywa.'
  - id: polprosta
    name: Zbiór rozwiązań
    text: 'Półprosta: wszystkie liczby, dla których nierówność jest prawdziwa. Pod spodem zapis w postaci przedziału.'
  - id: kraniec
    name: Kraniec
    text: 'Pełna kropka i nawias $[\ ]$ (to samo co $\langle\ \rangle$) – kraniec należy do zbioru ($\le$, $\ge$). Pusta kropka i nawias $(\ )$ – nie należy ($<$, $>$).'
```

## Schemat trzech wyczerpujących przypadków dla nierówności A(m) · x > B(m)

Każde równanie liniowe z parametrem porządkujemy najpierw do postaci $A(m) \cdot x = B(m)$, a każdą nierówność liniową do jednej z czterech postaci: $A(m) \cdot x > B(m)$, $A(m) \cdot x \ge B(m)$, $A(m) \cdot x < B(m)$ albo $A(m) \cdot x \le B(m)$ – wszystkie wyrazy z niewiadomą $x$ przenosimy na lewą stronę i wyłączamy $x$ przed nawias, a wszystkie wyrazy bez $x$ przenosimy na prawą stronę. To porządkowanie polega wyłącznie na dodawaniu i odejmowaniu wyrażeń od obu stron, więc jest w 100% bezpieczne dla każdego $m \in \mathbb{R}$ i nigdy nie zmienia znaku nierówności.

Dopiero w chwili, gdy chcemy pozbyć się współczynnika $A(m)$ stojącego przy $x$, musimy podzielić oś parametru $m$ na rozłączne obszary, które razem pokrywają cały zbiór $\mathbb{R}$:

- W **równaniu** $A(m) \cdot x = B(m)$ wystarczą **dwa** przypadki: $A(m) \neq 0$ (dzielimy i dostajemy jedno rozwiązanie $x = \frac{B(m)}{A(m)}$) oraz $A(m) = 0$ (podstawiamy konkretne wartości $m$ i sprawdzamy, czy równanie jest tożsamościowe $0 = 0$, czy sprzeczne $0 = B(m) \neq 0$).
- W **nierówności** $A(m) \cdot x > B(m)$ (oraz analogicznie dla $\ge$, $<$, $\le$) musimy rozważyć **trzy** wyczerpujące przypadki, ponieważ ważny jest nie tylko sam fakt niezerowości $A(m)$, ale także jego znak!

```callout
kind: definicja
title: Schemat trzech przypadków dla nierówności liniowej A(m) · x > B(m)
text: |
  Po sprowadzeniu nierówności do postaci $A(m) \cdot x > B(m)$ dzielimy oś parametru $m \in \mathbb{R}$ na trzy wzajemnie wykluczające się przypadki:

  1. **Przypadek 1 – $A(m) > 0$:** Dzielimy obie strony przez liczbę **dodatnią** $A(m)$. Znak nierówności **zostaje bez zmian**:

  $$
  x > \frac{B(m)}{A(m)}
  $$

  2. **Przypadek 2 – $A(m) < 0$:** Dzielimy obie strony przez liczbę **ujemną** $A(m)$. Znak nierówności **odwraca się**:

  $$
  x < \frac{B(m)}{A(m)}
  $$

  3. **Przypadek 3 – $A(m) = 0$:** **Nie dzielimy!** Podstawiamy każdą liczbę $m$ zerującą $A(m)$ bezpośrednio do nierówności i sprawdzamy otrzymane zdanie liczbowe bez niewiadomej $x$ (czyli $0 > B(m)$):
     - jeśli zdanie liczbowe jest **prawdziwe** (np. $0 > -3$), nierówność jest **tożsamościowa** ($x \in \mathbb{R}$),
     - jeśli zdanie liczbowe jest **fałszywe** (np. $0 > 5$ albo $0 > 0$), nierówność jest **sprzeczna** ($x \in \emptyset$).

  Identyczny schemat działa dla znaków $\ge$, $<$ oraz $\le$. Zwracaj szczególną uwagę na przypadek $0$ po obu stronach: zdania $0 > 0$ i $0 < 0$ są **fałszywe** ($x \in \emptyset$), natomiast $0 \ge 0$ i $0 \le 0$ są **prawdziwe** ($x \in \mathbb{R}$)!
```

Prześledź ten schemat najpierw na przykładzie, w którym współczynnik $A(m)$ jest prostym wyrażeniem liniowym $(m - 2)$.

```derivation
title: 'Przykład 1 – pełna dyskusja nierówności ze współczynnikiem liniowym'
intro: 'Rozwiąż nierówność $(m - 2)x + 3 > 2m - 1$ w zależności od wartości parametru $m \in \mathbb{R}$.'
idea: 'Najpierw porządkujemy nierówność do postaci $A(m) \cdot x > B(m)$, przenosząc $3$ na prawą stronę. Zanim podzielimy przez $(m - 2)$, rozbijamy oś parametru na trzy wyczerpujące przypadki: $m > 2$, $m < 2$ oraz $m = 2$.'
parts:
  - label: 'Krok wstępny – uporządkowanie (dla każdego m ∈ ℝ)'
    task: '(m - 2)x + 3 > 2m - 1'
    steps:
      - eq: '(m - 2)x + 3 > 2m - 1'
        op: 'Odejmujemy $3$ od obu stron nierówności'
        why: 'Odejmowanie liczby $3$ nie zależy od parametru $m$ i nigdy nie zmienia zwrotu nierówności. Po lewej stronie zostaje wyłącznie wyraz z niewiadomą $x$.'
      - eq: '(m - 2)x > 2m - 4'
        op: 'Wyłączamy $2$ przed nawias po prawej stronie'
        why: 'Rozkład $2m - 4 = 2(m - 2)$ pozwala od razu zobaczyć wspólny czynnik $(m - 2)$, ale NIE wolno go jeszcze skracać przed ustaleniem znaku $(m - 2)$!'
    final: '(m - 2)x > 2(m - 2)'
  - label: 'Przypadek 1: m − 2 > 0, czyli m > 2'
    task: '(m - 2)x > 2(m - 2), \qquad m \in (2;\; +\infty)'
    steps:
      - eq: '(m - 2)x > 2(m - 2)'
        op: 'Dzielimy obie strony przez dodatnie wyrażenie $(m - 2)$'
        why: 'Skoro $m > 2$, to $(m - 2) > 0$. Dzielenie przez liczbę dodatnią zachowuje znak $>$.'
      - eq: 'x > \frac{2(m - 2)}{m - 2}'
        op: 'Skracamy wspólny czynnik $(m - 2)$ w liczniku i mianowniku, otrzymując $x > 2$'
        why: 'W tym przypadku $m > 2$, więc $(m - 2) \neq 0$ – wolno skrócić ten czynnik.'
    final: 'x \in (2;\; +\infty)'
  - label: 'Przypadek 2: m − 2 < 0, czyli m < 2'
    task: '(m - 2)x > 2(m - 2), \qquad m \in (-\infty;\; 2)'
    steps:
      - eq: '(m - 2)x > 2(m - 2)'
        op: 'Dzielimy obie strony przez ujemne wyrażenie $(m - 2)$ i ODWRACAMY znak $>$ na $<$'
        why: 'Skoro $m < 2$, to $(m - 2) < 0$. Dzielenie nierówności przez liczbę ujemną odwraca jej zwrot.'
      - eq: 'x < \frac{2(m - 2)}{m - 2}'
        op: 'Skracamy wspólny czynnik $(m - 2)$ wewnątrz ułamka, otrzymując $x < 2$'
        why: 'W tym przypadku $m < 2$, więc $(m - 2) \neq 0$. Skracanie ujemnego czynnika w liczniku i mianowniku tego samego ułamka NIE odwraca znaku nierówności, bo wartość prawej strony pozostaje równa $2$ (np. dla $m = 1$ mamy $\frac{2 \cdot (-1)}{-1} = \frac{-2}{-1} = 2$).'
    final: 'x \in (-\infty;\; 2)'
  - label: 'Przypadek 3: m − 2 = 0, czyli m = 2'
    task: '(2 - 2)x > 2(2 - 2)'
    steps:
      - eq: '0 \cdot x > 0'
        op: 'Oceniamy prawdziwość otrzymanego zdania liczbowego'
        why: 'Lewa strona wynosi $0$ dla każdej liczby $x$, a nierówność $0 > 0$ jest ostra i fałszywa (zero nie jest ostro większe od zera). Żadna liczba rzeczywista $x$ jej nie spełnia.'
    final: 'x \in \emptyset'
result: 'Podsumowanie odpowiedzi: dla $m \in (2;\; +\infty)$ mamy $x \in (2;\; +\infty)$; dla $m \in (-\infty;\; 2)$ mamy $x \in (-\infty;\; 2)$; dla $m = 2$ nierówność jest sprzeczna ($x \in \emptyset$).'
```

## Gdy współczynnik przy x jest trójmianem kwadratowym parametru

Często współczynnik $A(m)$ stojący przy niewiadomej $x$ jest wyrażeniem kwadratowym względem parametru $m$, na przykład $(m^2 - 4)x \le m + 2$. Zanim podzielisz nierówność przez $m^2 - 4$, musisz najpierw rozwiązać pomocniczą nierówność kwadratową na osi parametru $m$, aby wiedzieć, gdzie $m^2 - 4 > 0$, gdzie $m^2 - 4 < 0$, a gdzie $m^2 - 4 = 0$.

```recap
title: Jak wyznaczyć znak wyrażenia kwadratowego m² − 4?
prompt: Zanim podzielisz nierówność przez wyrażenie kwadratowe z parametrem $m$, przypomnij sobie rozkład różnicy kwadratów i czytanie znaku paraboli.
tabs:
  - label: Rozkład m² − 4 na czynniki
    text: 'Ze wzoru na różnicę kwadratów $a^2 - b^2 = (a - b)(a + b)$ otrzymujemy $m^2 - 4 = (m - 2)(m + 2)$. Miejsca zerowe tego wyrażenia to $m = -2$ oraz $m = 2$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: Otwórz lekcję o wzorach skróconego mnożenia
  - label: Znak paraboli y = m² − 4
    text: 'Parabola $y = m^2 - 4$ ma współczynnik wiodący $1 > 0$, więc jej ramiona są skierowane w górę. Zatem $m^2 - 4 > 0$ na zewnątrz pierwiastków: $m \in (-\infty;\; -2) \cup (2;\; +\infty)$, natomiast $m^2 - 4 < 0$ między pierwiastkami: $m \in (-2;\; 2)$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/nierownosci-kwadratowe
    linkLabel: Otwórz lekcję o nierównościach kwadratowych
```

```derivation
title: 'Przykład 2 – nierówność ze współczynnikiem kwadratowym w parametrze'
intro: 'Rozwiąż nierówność $(m^2 - 4)x \le m + 2$ w zależności od wartości parametru $m \in \mathbb{R}$.'
idea: 'Wyznaczamy znak współczynnika $A(m) = m^2 - 4 = (m - 2)(m + 2)$ na całej osi $m$, a następnie rozpatrujemy osobno przedziały dodatniości i ujemności $A(m)$ oraz obie liczby zerujące $A(m)$: $m = -2$ i $m = 2$.'
parts:
  - label: 'Podział osi parametru m według znaku A(m) = m² − 4'
    task: 'A(m) = m^2 - 4 = (m - 2)(m + 2)'
    steps:
      - eq: 'm^2 - 4 = 0 \iff m = -2 \;\text{ lub }\; m = 2'
        op: 'Odczytujemy znak paraboli $y = m^2 - 4$ o ramionach skierowanych w górę'
        why: 'Współczynnik przy $m^2$ wynosi $1 > 0$, więc wartości są dodatnie poza przedziałem między pierwiastkami oraz ujemne wewnątrz przedziału $(-2;\; 2)$.'
    final: '\begin{gathered} A(m) > 0 \iff m \in (-\infty;\; -2) \cup (2;\; +\infty) \\ A(m) < 0 \iff m \in (-2;\; 2) \end{gathered}'
  - label: 'Przypadek 1: m ∈ (−∞; −2) ∪ (2; +∞)'
    task: '(m^2 - 4)x \le m + 2, \qquad m^2 - 4 > 0'
    steps:
      - eq: '(m^2 - 4)x \le m + 2'
        op: 'Dzielimy obie strony przez dodatnią liczbę $(m^2 - 4)$ – znak $\le$ zostaje'
        why: 'Na zbiorze $(-\infty;\; -2) \cup (2;\; +\infty)$ współczynnik $(m^2 - 4)$ jest ściśle dodatni.'
      - eq: 'x \le \frac{m + 2}{m^2 - 4}'
        op: 'Rozkładamy mianownik na czynniki $(m - 2)(m + 2)$'
      - eq: 'x \le \frac{m + 2}{(m - 2)(m + 2)}'
        op: 'Skracamy wspólny czynnik $(m + 2)$ w liczniku i mianowniku, otrzymując $x \le \frac{1}{m - 2}$'
        why: 'W tym przypadku $m \neq -2$, więc $m + 2 \neq 0$. Uwaga: dla $m < -2$ czynnik $(m + 2)$ jest ujemny, ale jego skrócenie wewnątrz jednego ułamka NIE zmienia znaku nierówności, bo wartość prawej strony pozostaje taka sama (sprawdź dla $m = -3$: $\frac{-1}{(-5)(-1)} = \frac{-1}{5} = \frac{1}{-5}$).'
    final: 'x \in \left(-\infty;\; \frac{1}{m - 2}\right]'
  - label: 'Przypadek 2: m ∈ (−2; 2)'
    task: '(m^2 - 4)x \le m + 2, \qquad m^2 - 4 < 0'
    steps:
      - eq: '(m^2 - 4)x \le m + 2'
        op: 'Dzielimy obie strony przez ujemną liczbę $(m^2 - 4)$ i ODWRACAMY znak $\le$ na $\ge$'
        why: 'Dla każdego $m \in (-2;\; 2)$ wyrażenie $(m^2 - 4)$ jest ujemne, więc kierunek nierówności się odwraca.'
      - eq: 'x \ge \frac{m + 2}{m^2 - 4}'
        op: 'Rozkładamy mianownik ze wzoru na różnicę kwadratów $(m - 2)(m + 2)$'
      - eq: 'x \ge \frac{m + 2}{(m - 2)(m + 2)}'
        op: 'Skracamy niezerowy czynnik $(m + 2)$ w liczniku i mianowniku, otrzymując $x \ge \frac{1}{m - 2}$'
        why: 'W przedziale $(-2;\; 2)$ zachodzi $m + 2 > 0$, więc w szczególności $m + 2 \neq 0$.'
    final: 'x \in \left[\frac{1}{m - 2};\; +\infty\right)'
  - label: 'Przypadek 3: m = −2'
    task: '((-2)^2 - 4)x \le -2 + 2'
    steps:
      - eq: '0 \cdot x \le 0'
        op: 'Sprawdzamy prawdziwość nieostrej nierówności $0 \le 0$'
        why: 'Zero jest mniejsze lub równe zeru – zdanie $0 \le 0$ jest prawdziwe dla każdej liczby rzeczywistej $x$.'
    final: 'x \in \mathbb{R}'
  - label: 'Przypadek 4: m = 2'
    task: '(2^2 - 4)x \le 2 + 2'
    steps:
      - eq: '0 \cdot x \le 4'
        op: 'Sprawdzamy prawdziwość nierówności $0 \le 4$'
        why: 'Zero jest mniejsze od czterech – zdanie $0 \le 4$ jest również prawdziwe dla każdej liczby rzeczywistej $x$.'
    final: 'x \in \mathbb{R}'
result: 'Dla $m \in (-\infty;\; -2) \cup (2;\; +\infty)$ mamy $x \in \left(-\infty;\; \frac{1}{m - 2}\right]$; dla $m \in (-2;\; 2)$ mamy $x \in \left[\frac{1}{m - 2};\; +\infty\right)$; dla $m \in \{-2,\; 2\}$ nierówność jest tożsamościowa ($x \in \mathbb{R}$).'
```

## Pytania maturalne: kiedy nierówność liniowa jest sprzeczna albo tożsamościowa?

Na sprawdzianach i maturze rzadziej trzeba wypisywać pełną dyskusję wszystkich czterech przedziałów, a znacznie częściej pojawia się konkretne pytanie: *„Dla jakich wartości parametru $m$ nierówność liniowa jest sprzeczna?”* albo *„Dla jakich wartości $m$ nierówność jest spełniona przez każdą liczbę rzeczywistą $x$?”*.

Tu działa jedna niezwykle poręczna zasada: **dopóki współczynnik $A(m)$ przy zmiennej $x$ jest różny od zera, nierówność liniowa $A(m) \cdot x > B(m)$ po podzieleniu przez $A(m)$ daje zawsze półprostą** (albo $(k;\; +\infty)$, albo $(-\infty;\; k)$). Półprosta nigdy nie jest zbiorem pustym $\emptyset$ i nigdy nie jest całym zbiorem $\mathbb{R}$!

```callout
kind: wskazowka
title: Gdzie szukać nierówności sprzecznej lub tożsamościowej?
text: |
  Nierówność liniowa postaci $A(m) \cdot x > B(m)$ (oraz z każdym innym znakiem: $\ge$, $<$, $\le$) może być **sprzeczna** ($x \in \emptyset$) albo **tożsamościowa** ($x \in \mathbb{R}$) **wyłącznie dla tych wartości parametru $m$, dla których $A(m) = 0$**!

  To jednak tylko **warunek konieczny**, a nie wystarczający: po znalezieniu wszystkich miejsc zerowych współczynnika $A(m)$ musisz **każde z nich osobno podstawić** do nierówności i sprawdzić, czy daje prawdę ($x \in \mathbb{R}$), czy fałsz ($x \in \emptyset$).
```

```recap
title: Przypomnienie – ostrość znaku przy zerowaniu współczynnika przy x
prompt: Zanim rozwiążesz zadanie o nierówności sprzecznej lub tożsamościowej, sprawdź tabelę czterech zdań z zerem po obu stronach.
tabs:
  - label: '0 > 0 oraz 0 < 0 kontra 0 ≥ 0 oraz 0 ≤ 0'
    text: 'Gdy po podstawieniu wartości parametru otrzymasz zero po obu stronach, o odpowiedzi decyduje wyłącznie ostrość znaku: $0 > 0$ i $0 < 0$ to zdania fałszywe ($x \in \emptyset$), natomiast $0 \ge 0$ i $0 \le 0$ to zdania prawdziwe ($x \in \mathbb{R}$).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/rownania-sprzeczne-i-tozsamosciowe
    linkLabel: Otwórz lekcję o nierównościach sprzecznych i tożsamościowych
```

```derivation
title: 'Przykład 3 – kiedy nierówność liniowa z parametrem jest sprzeczna?'
intro: 'Wyznacz wszystkie wartości parametru $m \in \mathbb{R}$, dla których nierówność $(2m - 6)x > m^2 - 9$ jest sprzeczna (ma zbiór rozwiązań $x \in \emptyset$).'
task: '(2m - 6)x > m^2 - 9'
idea: 'Dla $2m - 6 \neq 0$ nierówność zawsze sprowadza się do półprostej, więc nigdy nie jest sprzeczna. Jedyny kandydat na brak rozwiązań pochodzi z warunku $2m - 6 = 0$, czyli $m = 3$ – sprawdzamy go bezpośrednim podstawieniem.'
steps:
  - label: 'Krok 1 – Przypadek 2m − 6 ≠ 0'
    text: 'Dla $m \neq 3$ nierówność nigdy nie jest sprzeczna:'
    eq: '2m - 6 \neq 0 \iff m \neq 3'
    op: 'Szukamy więc jedynej wartości parametru zerującej współczynnik przy $x$'
    why: 'Dla $m > 3$ dzielimy przez dodatnie $2m - 6$ i otrzymujemy $x > \frac{(m - 3)(m + 3)}{2(m - 3)} = \frac{m + 3}{2}$ (półprosta, niepusta). Dla $m < 3$ dzielimy przez ujemne $2m - 6$ i otrzymujemy $x < \frac{m + 3}{2}$ (również niepusta półprosta). Zbiór rozwiązań nie jest pusty dla żadnego $m \neq 3$, więc sprzeczność może pojawić się tylko przy $2m - 6 = 0$.'
  - eq: '2m - 6 = 0 \iff 2m = 6 \iff m = 3'
    op: 'Podstawiamy $m = 3$ do wyjściowej nierówności'
  - eq: '(2 \cdot 3 - 6)x > 3^2 - 9'
    op: 'Obliczamy obie strony: $2 \cdot 3 - 6 = 0$ oraz $3^2 - 9 = 0$'
  - eq: '0 \cdot x > 0'
    op: 'Oceniamy prawdziwość otrzymanego zdania liczbowego $0 > 0$'
    why: 'Liczba $0$ nie jest ostro większa od $0$, więc zdanie $0 > 0$ jest fałszywe dla każdej liczby $x \in \mathbb{R}$. Zatem dla $m = 3$ zbiór rozwiązań to $x \in \emptyset$.'
final: 'm = 3'
result: 'Nierówność $(2m - 6)x > m^2 - 9$ jest sprzeczna dokładnie dla $m = 3$. Zauważ kontrast: gdyby w treści stał znak nieostry $\ge$, dla $m = 3$ otrzymalibyśmy $0 \ge 0$ (prawdę dla każdego $x$), więc nierówność nie byłaby sprzeczna dla żadnej wartości parametru $m$!'
```

## Zadania do samodzielnej próby

Rozwiąż poniższe trzy zadania samodzielnie, zanim rozwiniesz pełne rozwiązania krok po kroku. W drugim zadaniu zwróć szczególną uwagę na minus stojący przed parametrem $m$, a w trzecim sprawdź osobno oba miejsca zerowe współczynnika przy $x$.

```reveal
title: 'Zadanie 1 – pełna dyskusja równania liniowego z parametrem'
prompt: 'Przeprowadź pełną dyskusję rozwiązań równania $(m - 3)x = m^2 - 9$ w zależności od wartości parametru $m \in \mathbb{R}$.'
hint: 'W równaniu nie ma odwracania znaku – dzielisz oś parametru tylko na dwa przypadki: $m - 3 \neq 0$ (dzielenie i skrócenie) oraz $m - 3 = 0$ (podstawienie $m = 3$).'
idea: 'Wyznaczamy wartość parametru zerującą współczynnik przy $x$ ($m = 3$). Dla $m \neq 3$ dzielimy obie strony przez $(m - 3)$ i korzystamy ze wzoru na różnicę kwadratów; dla $m = 3$ podstawiamy liczbę $3$ wprost do równania.'
parts:
  - label: 'Przypadek 1: m ≠ 3'
    task: '(m - 3)x = m^2 - 9'
    steps:
      - eq: '(m - 3)x = m^2 - 9'
        op: 'Dzielimy obie strony przez niezerowe wyrażenie $(m - 3)$'
        why: 'W tym przypadku $m - 3 \neq 0$, więc dzielenie jest dozwolone i zachowuje równoważność równania.'
      - eq: 'x = \frac{m^2 - 9}{m - 3}'
        op: 'Rozkładamy licznik ze wzoru na różnicę kwadratów: $m^2 - 9 = (m - 3)(m + 3)$'
      - eq: 'x = \frac{(m - 3)(m + 3)}{m - 3}'
        op: 'Skracamy wspólny niezerowy czynnik $(m - 3)$'
    final: 'x = m + 3'
  - label: 'Przypadek 2: m = 3'
    task: '(3 - 3)x = 3^2 - 9'
    steps:
      - eq: '0 \cdot x = 0'
        op: 'Równość prawdziwa dla każdej liczby rzeczywistej $x$'
        why: 'Równanie ma nieskończenie wiele rozwiązań (jest tożsamościowe).'
    final: 'x \in \mathbb{R}'
result: 'Dla $m \in \mathbb{R} \setminus \{3\}$ równanie ma dokładnie jedno rozwiązanie $x = m + 3$; dla $m = 3$ równanie jest tożsamościowe ($x \in \mathbb{R}$). Równanie nigdy nie jest sprzeczne.'
```

```reveal
title: 'Zadanie 2 – pułapka minusa przed parametrem m'
prompt: 'Rozwiąż nierówność $(3 - m)x \ge 6 - 2m$ w zależności od wartości parametru $m \in \mathbb{R}$.'
hint: 'Uważaj na kolejność w nawiasie $(3 - m)$! Kiedy $3 - m > 0$? Wtedy, gdy $m < 3$, a NIE wtedy, gdy $m > 3$! Zapisz prawą stronę jako $2(3 - m)$ i sprawdź wszystkie trzy przypadki.'
idea: 'Zapisujemy prawą stronę jako $6 - 2m = 2(3 - m)$ i rozbijamy oś parametru na trzy przypadki według znaku współczynnika $(3 - m)$: $m < 3$, $m > 3$ oraz $m = 3$.'
parts:
  - label: 'Przypadek 1: 3 − m > 0, czyli m < 3'
    task: '(3 - m)x \ge 2(3 - m), \qquad m \in (-\infty;\; 3)'
    steps:
      - eq: '(3 - m)x \ge 2(3 - m)'
        op: 'Dzielimy obie strony przez dodatnią liczbę $(3 - m)$ – znak $\ge$ bez zmian'
        why: 'Dla $m < 3$ mamy $3 - m > 0$, więc zwrot nierówności pozostaje taki sam.'
      - eq: 'x \ge \frac{2(3 - m)}{3 - m}'
        op: 'Skracamy niezerowy czynnik $(3 - m)$, otrzymując $x \ge 2$'
    final: 'x \in [2;\; +\infty)'
  - label: 'Przypadek 2: 3 − m < 0, czyli m > 3'
    task: '(3 - m)x \ge 2(3 - m), \qquad m \in (3;\; +\infty)'
    steps:
      - eq: '(3 - m)x \ge 2(3 - m)'
        op: 'Dzielimy obie strony przez ujemną liczbę $(3 - m)$ i ODWRACAMY znak $\ge$ na $\le$'
        why: 'Dla $m > 3$ wyrażenie $(3 - m)$ jest ujemne (np. dla $m = 5$ wynosi $-2$), więc znak nierówności odwraca się.'
      - eq: 'x \le \frac{2(3 - m)}{3 - m}'
        op: 'Skracamy niezerowy czynnik $(3 - m)$ wewnątrz ułamka, otrzymując $x \le 2$'
    final: 'x \in (-\infty;\; 2]'
  - label: 'Przypadek 3: 3 − m = 0, czyli m = 3'
    task: '(3 - 3)x \ge 6 - 2 \cdot 3'
    steps:
      - eq: '0 \cdot x \ge 0'
        op: 'Zdanie $0 \ge 0$ jest prawdziwe dla każdego $x \in \mathbb{R}$'
        why: 'Nierówność jest nieostra ($\ge$), więc równość $0 = 0$ ją spełnia.'
    final: 'x \in \mathbb{R}'
result: 'Dla $m \in (-\infty;\; 3)$ mamy $x \in [2;\; +\infty)$; dla $m \in (3;\; +\infty)$ mamy $x \in (-\infty;\; 2]$; dla $m = 3$ mamy $x \in \mathbb{R}$.'
```

```reveal
title: 'Zadanie 3 – kiedy nierówność zachodzi dla każdego x ∈ ℝ?'
prompt: 'Wyznacz wszystkie wartości parametru $m \in \mathbb{R}$, dla których nierówność $(m^2 - 1)x > m - 1$ jest spełniona przez każdą liczbę rzeczywistą $x \in \mathbb{R}$.'
hint: 'Dla $m^2 - 1 \neq 0$ zbiorem rozwiązań jest zawsze półprosta (nigdy całe $\mathbb{R}$). Znajdź więc oba miejsca zerowe wyrażenia $m^2 - 1$ i podstaw każde z nich osobno do nierówności!'
idea: 'Rozwiązujemy równanie $m^2 - 1 = 0$, otrzymując dwa kandydaty $m = 1$ oraz $m = -1$, i sprawdzamy każdego z nich podstawieniem do nierówności.'
steps:
  - text: 'Dla $m^2 - 1 \neq 0$ dzielenie daje półprostą (nigdy całe $\mathbb{R}$), więc sprawdzamy wyłącznie miejsca zerowe współczynnika przy $x$:'
    eq: 'm^2 - 1 = 0 \iff (m - 1)(m + 1) = 0'
    op: 'Odczytujemy oba miejsca zerowe współczynnika $(m^2 - 1)$'
  - eq: 'm = 1 \quad \text{lub} \quad m = -1'
    op: 'Podstawiamy pierwszego kandydata $m = 1$ do nierówności'
  - eq: '(1^2 - 1)x > 1 - 1 \iff 0 > 0'
    note: 'Zdanie $0 > 0$ jest fałszywe ($x \in \emptyset$), więc wartość $m = 1$ odrzucamy.'
    op: 'Podstawiamy drugiego kandydata $m = -1$ do nierówności'
    why: 'Nierówność jest ostra ($>$), więc dla $m = 1$ daje fałsz $0 > 0$ i zbiór pusty, a nie całe $\mathbb{R}$.'
  - eq: '((-1)^2 - 1)x > -1 - 1 \iff 0 > -2'
    op: 'Akceptujemy $m = -1$, bo zdanie $0 > -2$ jest prawdziwe dla każdego $x \in \mathbb{R}$'
    why: 'Liczba $0$ jest rzeczywiście większa od $-2$, niezależnie od wyboru niewiadomej $x$.'
final: 'm = -1'
```

## Sprawdź się

```quiz
title: 'Quiz podsumowujący – nierówności i równania liniowe z parametrem'
questions:
  - question: 'W nierówności $(m + 4)x < 2m + 8$ chcemy podzielić obie strony przez $(m + 4)$. Dla jakich wartości parametru $m$ znak nierówności $<$ musi się odwrócić na $>$?'
    options:
      - text: 'Dla $m > -4$.'
        feedback: 'Gdy $m > -4$, wyrażenie $(m + 4)$ jest dodatnie – znak nierówności pozostaje wtedy bez zmian.'
      - text: 'Dla $m < 4$.'
        feedback: 'Sprawdź znak wyrażenia $(m + 4)$ na przykład dla $m = 0$: otrzymujesz $0 + 4 = 4 > 0$, więc znak się nie odwraca!'
      - text: 'Dla $m < -4$.'
        correct: true
      - text: 'Dla $m = -4$.'
        feedback: 'Dla $m = -4$ wyrażenie $(m + 4)$ wynosi $0$, więc w ogóle nie wolno przez nie dzielić.'
    explanation: 'Znak nierówności odwraca się dokładnie wtedy, gdy dzielnik jest ujemny: $m + 4 < 0 \iff m < -4$.'
  - question: 'Jaki jest zbiór rozwiązań nierówności $(m - 5)x \le 10 - 2m$ dla parametru $m = 5$?'
    options:
      - text: '$x \in \mathbb{R}$'
        correct: true
      - text: '$x \in \emptyset$'
        feedback: 'Zwróć uwagę na nieostry znak $\le$! Zdanie $0 \le 0$ jest prawdziwe, a nie fałszywe.'
      - text: '$x \le -2$'
        feedback: 'Dla $m = 5$ nie wolno dzielić przez $(m - 5) = 0$ ani skracać tego czynnika.'
      - text: '$x \ge -2$'
        feedback: 'Dla $m = 5$ lewa strona wynosi $0 \cdot x = 0$, a prawa $10 - 10 = 0$, więc niewiadoma $x$ znika z nierówności.'
    explanation: 'Po podstawieniu $m = 5$ otrzymujemy $(5 - 5)x \le 10 - 10$, czyli $0 \cdot x \le 0$. Ponieważ $0 \le 0$ jest prawdą dla każdej liczby $x$, zbiorem rozwiązań jest cały zbiór $\mathbb{R}$.'
  - question: 'Dla jakich wartości parametru $m \in \mathbb{R}$ nierówność $(m - 1)x > 3$ jest sprzeczna ($x \in \emptyset$)?'
    options:
      - text: 'Dla $m < 1$.'
        feedback: 'Gdy $m < 1$, dzielimy przez ujemne $(m - 1)$ i otrzymujemy półprostą $x < \frac{3}{m - 1}$, która ma nieskończenie wiele rozwiązań.'
      - text: 'Dla $m \le 1$.'
        feedback: 'Wszystkie liczby $m < 1$ dają niepustą półprostą rozwiązań – sprzeczność powstaje wyłącznie dla $m - 1 = 0$, czyli dla $m = 1$.'
      - text: 'Dla żadnej wartości parametru $m$.'
        feedback: 'Podstaw $m = 1$ do nierówności i sprawdź, jakie zdanie liczbowe otrzymujesz.'
      - text: 'Dla $m = 1$.'
        correct: true
    explanation: 'Dla $m \neq 1$ nierówność ma jako rozwiązanie półprostą (zawsze niepustą). Dla $m = 1$ otrzymujemy $0 \cdot x > 3$, czyli fałszywe zdanie $0 > 3$, więc $x \in \emptyset$.'
  - question: 'Dla jakich wartości parametru $m \in \mathbb{R}$ dzielenie nierówności $(m^2 - 9)x \ge 5$ przez $(m^2 - 9)$ pozostawia znak $\ge$ bez zmiany?'
    options:
      - text: '$m \in (-3;\; 3)$'
        feedback: 'Dla $m \in (-3;\; 3)$ (np. $m = 0$) mamy $m^2 - 9 = -9 < 0$, więc znak $\ge$ musiałby się odwrócić na $\le$!'
      - text: '$m \in (-\infty;\; -3) \cup (3;\; +\infty)$'
        correct: true
      - text: '$m \in (3;\; +\infty)$'
        feedback: 'Zgubiono lewą gałąź paraboli! Dla $m = -5$ mamy $(-5)^2 - 9 = 25 - 9 = 16 > 0$, więc znak również zostaje bez zmian.'
      - text: '$m \in (-\infty;\; -3] \cup [3;\; +\infty)$'
        feedback: 'Dla $m = -3$ oraz $m = 3$ mamy $m^2 - 9 = 0$, a przez zero dzielić nie wolno.'
    explanation: 'Znak nierówności zostaje bez zmian wyłącznie przy dzieleniu przez liczbę ściśle dodatnią: $m^2 - 9 > 0 \iff (m - 3)(m + 3) > 0 \iff m \in (-\infty;\; -3) \cup (3;\; +\infty)$.'
  - question: 'Załóżmy, że parametr spełnia warunek $m < 0$. Która nierówność opisuje zbiór rozwiązań nierówności $mx \ge m^2$?'
    options:
      - text: '$x \ge m$'
        feedback: 'Skoro $m < 0$, to dzielimy obie strony przez liczbę ujemną – znak $\ge$ musi się odwrócić!'
      - text: '$x \le -m$'
        feedback: 'Iloraz $\frac{m^2}{m}$ wynosi $m$ (dla $m \neq 0$), a nie $-m$. Sprawdź na liczbie $m = -2$: nierówność $-2x \ge 4$ po podzieleniu przez $-2$ daje $x \le -2$, czyli dokładnie $x \le m$.'
      - text: '$x \le m$'
        correct: true
      - text: '$x \ge -m$'
        feedback: 'Sprawdź dla $m = -2$: lewa strona $-2x \ge 4$ daje $x \le -2$, natomiast zapis $x \ge -(-2)$ oznaczałby $x \ge 2$ – zupełnie odwrotnie.'
    explanation: 'Ponieważ $m < 0$, dzielimy obie strony nierówności $mx \ge m^2$ przez ujemną liczbę $m$ i odwracamy znak $\ge$ na $\le$: $x \le \frac{m^2}{m}$, czyli $x \le m$.'
```

## Podsumowanie

```callout
kind: zapamietaj
title: Podsumowanie lekcji
text: |
  - **Parametr $m$** jest ustalonym „pokrętłem” sterującym współczynnikami – każda wartość $m$ tworzy osobną nierówność z niewiadomą $x$.
  - **Zawsze najpierw uporządkuj** nierówność do postaci $A(m) \cdot x > B(m)$ (lub z innym znakiem), bo dodawanie i odejmowanie nigdy nie zmienia znaku nierówności.
  - **Zanim podzielisz przez $A(m)$, podziel oś parametru na trzy wyczerpujące przypadki:** $A(m) > 0$ (znak bez zmian), $A(m) < 0$ (znak odwrócony) oraz $A(m) = 0$ (bez dzielenia – podstaw konkretne wartości $m$ i sprawdź prawdziwość zdania liczbowego).
  - **Skracanie niezerowego czynnika wewnątrz ułamka** (np. $\frac{m + 2}{(m - 2)(m + 2)} = \frac{1}{m - 2}$ dla $m \neq -2$) nigdy nie zmienia znaku nierówności, nawet gdy ten czynnik jest ujemny – znak odwraca się wyłącznie przy mnożeniu lub dzieleniu **obu stron nierówności** przez liczbę ujemną.
  - **Nierówność liniowa z parametrem** może być sprzeczna ($x \in \emptyset$) lub tożsamościowa ($x \in \mathbb{R}$) **wyłącznie wtedy, gdy $A(m) = 0$** – ale każdą taką wartość $m$ trzeba osobno sprawdzić przez podstawienie.
```
