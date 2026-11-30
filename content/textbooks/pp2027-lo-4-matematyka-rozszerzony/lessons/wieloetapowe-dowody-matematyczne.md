---
title: 'Wieloetapowe dowody matematyczne: dowód wprost, analiza starożytnych i dowód nie wprost'
requirements: ["VI.1", "I.1"]
minutes: 45
status: szkic
goals:
  - przeprowadzisz wieloetapowy dowód wprost podzielności liczb całkowitych, łącząc rozkład na czynniki, dzielenie z resztą oraz warunek względnej pierwszości dzielników,
  - zastosujesz metodę analizy starożytnych z obowiązkowym etapem syntezy oraz równoważne przekształcanie tezy, bezbłędnie odróżniając strzałkę wynikania od strzałki równoważności,
  - skonstruujesz formalny dowód nie wprost, w tym dowód niewymierności pierwiastka i dowód braku rozwiązań całkowitych z użyciem klas reszt,
  - zweryfikujesz poprawność każdego kroku rozumowania i wyeliminujesz najczęstsze błędy logiczne, takie jak zakładanie tezy czy gubienie założeń.
keywords: [dowód matematyczny, dowód wprost, analiza starożytnych, synteza, równoważne przekształcanie tezy, dowód nie wprost, dzielenie z resztą, klasy reszt, liczby względnie pierwsze, niewymierność]
---

## Dlaczego jedna technika dowodowa nie wystarcza?

Wyobraź sobie trzy zupełnie różne pytania matematyczne, przed którymi staje maturzysta na poziomie rozszerzonym:

1. **Pytanie o podzielność dla nieskończenie wielu liczb:** czy dla każdej liczby całkowitej $n$ wyrażenie $n^2(n^2 - 1)$ jest podzielne przez $12$? Dla $n = 2$ dostajemy $4 \cdot 3 = 12$, dla $n = 3$ dostajemy $9 \cdot 8 = 72$ (czyli $12 \cdot 6$), a dla $n = 4$ dostajemy $16 \cdot 15 = 240$ (czyli $12 \cdot 20$). Jak jednak zamienić kilka udanych prób w żelazną pewność dla *wszystkich* liczb całkowitych?
2. **Pytanie o nierówność z pierwiastkiem lub równanie pierwiastkowe:** jak bezbłędnie wykazać, że dla dodatnich liczb $a$ i $b$ zachodzi $\sqrt{\frac{a^2 + b^2}{2}} \ge \frac{a + b}{2}$, albo rozwiązać równanie $\sqrt{x + 6} = x$ bez wpadnięcia w pułapkę pierwiastków obcych?
3. **Pytanie o nieistnienie obiektu:** jak udowodnić, że liczba $\sqrt{3}$ **nie daje się** zapisać w postaci ułamka zwykłego $\frac{p}{q}$? Komputer może wyliczyć miliard cyfr po przecinku ($1{,}7320508\dots$) i nadal nie rozstrzygnie, czy okres nie zaczyna się dopiero od miliard pierwszej cyfry!

Jedna prosta metoda z poziomu podstawowego (np. jednorazowe zwinięcie wyrażenia w kwadrat) okazuje się tu za słaba. Właśnie dlatego matematycy wypracowali **trzy uzupełniające się strategie wieloetapowego dowodzenia**: **dowód wprost** (często wsparty dzieleniem z resztą), **metodę analizy starożytnych** (wraz z uprawnionym równoważnym przekształcaniem tezy) oraz **dowód nie wprost** (sprowadzenie zaprzeczenia tezy do sprzeczności). Każda z tych metod usuwa konkretne ograniczenie poprzedniej.

```recap
title: 'Zanim zaczniesz – przypomnij sobie fundamenty dowodzenia z podstawy'
prompt: 'Wieloetapowe dowody rozszerzone opierają się na precyzji języka, rozkładzie wyrażeń na czynniki i wzorach skróconego mnożenia. Otwórz kartę, aby odświeżyć wybrane narzędzie.'
tabs:
  - label: 'Dowód a kontrprzykład'
    text: 'Sprawdzenie nawet stu konkretnych liczb nigdy nie dowodzi twierdzenia ogólnego, ale jeden kontrprzykład natychmiast obala takie twierdzenie. W dowodach nierówności pamiętamy o poprawnym kierunku wnioskowania: wolno liczyć $L - P$ albo stosować wyłącznie równoważne przekształcenia.'
    link: /lekcja/pp2027-lo-4-matematyka-podstawowy/jak-pisac-uzasadnienia-i-dowody
    linkLabel: 'Wróć do lekcji o uzasadnieniach i dowodach'
  - label: 'Wyłączanie przed nawias'
    text: 'Liczba całkowita $M$ dzieli się przez dodatnią liczbę całkowitą $d$ dokładnie wtedy, gdy $M = d \cdot c$ dla pewnej liczby całkowitej $c \in \mathbb{Z}$. Rozkład wyrażenia na czynniki pozwala uwidocznić dzielniki.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-1
    linkLabel: 'Wróć do wyrażeń algebraicznych'
  - label: 'Wzory skróconego mnożenia'
    text: 'W dowodach algebraicznych i arytmetycznych nieustannie używamy wzorów $(a \pm b)^2 = a^2 \pm 2ab + b^2$ oraz $a^2 - b^2 = (a - b)(a + b)$, a także kluczowej nierówności $x^2 \ge 0$ dla każdego $x \in \mathbb{R}$.'
    link: /lekcja/pp2027-lo-1-matematyka-podstawowy/t-ii-4
    linkLabel: 'Wróć do wzorów skróconego mnożenia'
  - label: 'Jak to się łączy z dzisiejszym tematem?'
    text: 'Dzisiaj połączysz znane przekształcenia algebraiczne z dzieleniem z resztą liczb całkowitych ($a = d \cdot q + r$ dla $a, q \in \mathbb{Z}$, $d \in \mathbb{Z}_+$, $0 \le r < d$) oraz ze ścisłą logiką trzech metod dowodzenia, budując kompletne, wieloetapowe rozumowania na poziomie rozszerzonym.'
```

## Dowód wprost i podział na klasy reszt z dzielenia liczb całkowitych

W **dowodzie wprost** wychodzimy od podanych założeń i prawdziwych twierdzeń, a następnie krok po kroku – wyłącznie poprawnymi przejściami logicznymi – docieramy do tezy. Gdy twierdzenie dotyczy **wszystkich liczb całkowitych** $n \in \mathbb{Z}$, kluczowym narzędziem redukcji nieskończonego zbioru do skończonej liczby przypadków jest **twierdzenie o dzieleniu z resztą**: dla ustalonego dzielnika $d \in \mathbb{Z}_+$ każdą liczbę całkowitą $n$ można jednoznacznie zapisać jako $n = d \cdot k + r$, gdzie $k \in \mathbb{Z}$ oraz $r \in \{0, 1, \dots, d - 1\}$.

Przy większych dzielnikach złożonych (takich jak $6 = 2 \cdot 3$ albo $12 = 3 \cdot 4$) rozpisywanie aż dwunastu klas reszt byłoby bardzo żmudne. Zamiast tego budujemy **dowód wieloetapowy**:

- **Etap 1:** wykazujemy podzielność wyrażenia przez $3$ (tylko trzy klasy reszt modulo $3$),
- **Etap 2:** wykazujemy podzielność tego samego wyrażenia przez $4$ (wystarczą dwie klasy reszt modulo $2$),
- **Etap 3:** łączymy oba etapy dzięki temu, że liczby $3$ i $4$ są **względnie pierwsze** ($\operatorname{NWD}(3, 4) = 1$).

Zobacz ten warunek na skokach po osi liczbowej: liczba podzielna przez $a$ i przez $b$ to miejsce, w którym lądują obie żabki.

```scene
model: matematyka/prostokaty-dzielnikow
title: 'Przypomnij sobie w obrazie: wspólne wielokrotności'
caption: 'Jedna żabka skacze co $a$, druga co $b$, obie od zera. Wspólne lądowania to liczby podzielne jednocześnie przez $a$ i przez $b$.'
height: 420
params: { widok: skoki, a: 3, b: 4, zakres: 36 }
controls:
  - { id: a, label: Skok pierwszej żabki, type: slider, min: 1, max: 12, step: 1, value: 3 }
  - { id: b, label: Skok drugiej żabki, type: slider, min: 0, max: 12, step: 1, value: 4 }
steps:
  - title: Podzielne przez 3
    text: 'Pierwsza żabka ląduje na wielokrotnościach $3$: $3, 6, 9, \dots$ – to klasy reszt $0$ modulo $3$.'
    focus: skoki-a
    state: { a: 3, b: 0, zakres: 36 }
  - title: Przez 3 i przez 4
    text: 'Druga skacze co $4$. Wspólne lądowania: $12, 24, 36$ – każde jest wielokrotnością $12 = 3 \cdot 4$.'
    focus: wspolne
    state: { a: 3, b: 4, zakres: 36 }
  - title: Pułapka – 2 i 6
    text: 'Skoki co $2$ i co $6$ spotykają się już w $6$. Liczba $6$ dzieli się przez $2$ i przez $6$, ale nie przez $2 \cdot 6 = 12$ – bo $\operatorname{NWD}(2, 6) = 2 \neq 1$.'
    focus: wspolne
    state: { a: 2, b: 6, zakres: 36 }
  - title: Twoja kolej
    text: 'Ustaw skoki $4$ i $6$. Gdzie jest pierwsze wspólne lądowanie? Czy dzielność przez $4$ i przez $6$ daje dzielność przez $24$?'
    state: { a: 4, b: 6, zakres: 36 }
parts:
  - id: skoki-a
    name: Skoki co a
    text: 'Lądowania na wielokrotnościach $a$.'
  - id: skoki-b
    name: Skoki co b
    text: 'Lądowania na wielokrotnościach $b$.'
  - id: wspolne
    name: Wspólne lądowania
    text: 'Wspólne wielokrotności $a$ i $b$ – wielokrotności $\operatorname{NWW}(a, b)$, które jest równe $a \cdot b$ tylko wtedy, gdy $\operatorname{NWD}(a, b) = 1$.'
```

```callout
kind: uwaga
title: 'Dlaczego warunek względnej pierwszości dzielników jest obowiązkowy?'
text: 'Jeśli liczba całkowita $M$ dzieli się przez $a$ oraz dzieli się przez $b$, to wniosek o podzielności liczby $M$ przez iloczyn $a \cdot b$ jest prawdziwy **tylko wtedy, gdy $\operatorname{NWD}(a, b) = 1$**. Przykładem ostrzegawczym jest liczba $M = 6$: liczba $6$ dzieli się przez $2$ i dzieli się przez $6$, lecz nie dzieli się przez $2 \cdot 6 = 12$, ponieważ $\operatorname{NWD}(2, 6) = 2 \neq 1$. Natomiast dla $a = 3$ i $b = 4$ mamy $\operatorname{NWD}(3, 4) = 1$, więc podzielność przez $3$ i przez $4$ gwarantuje podzielność przez $12$.'
```

```scene
model: matematyka/reszty-zegar-modularny
title: 'Przypomnij sobie w obrazie: trzy klasy reszt modulo 3'
caption: 'Każda godzina zegara zbiera całą klasę liczb całkowitych – na osi pod spodem mają one kolor swojej godziny. Kliknij godzinę albo wiersz, żeby wyróżnić jej klasę. Przyciskami zmienisz dzielnik: $3$ dla Etapu 1 dowodu, $2$ dla Etapu 2.'
height: 460
params: { tryb: klasy, d: 3, obraz: false, klasa: -1 }
controls:
  - id: d
    label: 'Dzielnik d'
    type: choice
    value: 3
    options: [{ value: 3, label: '3' }, { value: 2, label: '2' }]
steps:
  - title: Trzy godziny – trzy przypadki
    text: 'Każda liczba całkowita stoi na dokładnie jednej z trzech godzin: $n = 3k$, $n = 3k + 1$ albo $n = 3k + 2$. Dlatego Etap 1 dowodu ma tylko trzy przypadki, a nie nieskończenie wiele.'
    focus: klasy
    state: { d: 3, klasa: -1 }
  - title: 'Godzina 0: n = 3k'
    text: 'Sam czynnik $n$ stoi na godzinie $0$, więc dzieli się przez $3$. Na przykład dla $n = 6$: $M = 36 \cdot 35 = 1260 = 3 \cdot 420$.'
    state: { d: 3, klasa: 0 }
  - title: 'Godzina 1: n = 3k + 1'
    text: 'Liczba $n - 1$ stoi o godzinę wstecz – na godzinie $0$. Na przykład dla $n = 4$: $n - 1 = 3$, a $M = 16 \cdot 15 = 240$.'
    state: { d: 3, klasa: 1 }
  - title: 'Godzina 2: n = 3k + 2'
    text: 'Liczba $n + 1$ stoi o godzinę dalej – po pełnym obrocie wraca na godzinę $0$. Na przykład dla $n = 5$: $n + 1 = 6$, a $M = 25 \cdot 24 = 600$.'
    state: { d: 3, klasa: 2 }
  - title: Trzy kolejne liczby – trzy różne godziny
    text: 'Na osi kolory powtarzają się co trzy. Liczby $n - 1$, $n$, $n + 1$ zajmują zawsze trzy różne godziny, więc jedna z nich stoi na godzinie $0$. To cały mechanizm Etapu 1.'
    state: { d: 3, klasa: -1 }
  - title: 'Etap 2: zegar o dwóch godzinach'
    text: 'Modulo $2$ są tylko dwie klasy: liczby parzyste $2m$ i nieparzyste $2m + 1$. Dlatego w Etapie 2 wystarczą dwa przypadki.'
    state: { d: 2, klasa: -1 }
parts:
  - id: zegar
    name: Zegar reszt
    text: 'Godziny to możliwe reszty z dzielenia przez $d$.'
  - id: klasy
    name: Klasy reszt
    text: 'Każdy wiersz to jedna klasa: wszystkie liczby postaci $dk + r$ dla $k \in \mathbb{Z}$.'
```

Prześledź pełny, wieloetapowy dowód wprost dla wyrażenia $n^2(n^2 - 1)$.

```derivation
title: 'Przykład 1 – Wieloetapowy dowód wprost podzielności liczby n²(n² − 1) przez 12'
intro: 'Teza: dla każdej liczby całkowitej $n \in \mathbb{Z}$ liczba $M = n^2(n^2 - 1)$ jest podzielna przez $12$.'
steps:
  - label: 'Krok 1 – Rozkład wyrażenia M na czynniki'
    text: 'Stosujemy wzór na różnicę kwadratów $n^2 - 1 = (n - 1)(n + 1)$, aby uwidocznić trzy kolejne liczby całkowite $(n - 1)$, $n$ oraz $(n + 1)$.'
    eq: 'M = (n - 1) \cdot n \cdot (n + 1) \cdot n'
    op: 'Rozpoczynamy Etap 1: badamy podzielność wyrażenia $M$ przez $3$ za pomocą podziału zbioru $\mathbb{Z}$ na trzy klasy reszt modulo $3$'
    why: 'Z twierdzenia o dzieleniu z resztą każda liczba całkowita $n$ ma dokładnie jedną z trzech postaci: $n = 3k$, $n = 3k + 1$ albo $n = 3k + 2$ ($k \in \mathbb{Z}$).'
  - label: 'Krok 2 – Etap 1: podzielność przez 3 dla wszystkich trzech klas reszt'
    text: 'W każdej klasie wskazujemy konkretny czynnik wyrażenia $M$ podzielny przez $3$:'
    eq: '\begin{aligned} n = 3k &\implies 3 \mid n, \quad \text{bo } n = 3 \cdot k \\ n = 3k + 1 &\implies 3 \mid (n - 1), \quad \text{bo } n - 1 = 3 \cdot k \\ n = 3k + 2 &\implies 3 \mid (n + 1), \quad \text{bo } n + 1 = 3k + 3 = 3(k + 1) \end{aligned}'
    note: 'Ponieważ $k, k + 1 \in \mathbb{Z}$ oraz pozostałe czynniki wyrażenia $M = (n - 1)n(n + 1) \cdot n$ są liczbami całkowitymi, w każdym z trzech przypadków cały iloczyn $M$ jest wielokrotnością liczby $3$. Zatem $3 \mid M$.'
    op: 'Przechodzimy do Etapu 2: badamy podzielność wyrażenia $M$ przez $4$, dzieląc liczbę $n$ na parzystą i nieparzystą (klasy reszt modulo $2$)'
    why: 'Kwadrat liczby parzystej od razu daje czynnik $4$, a dla liczby nieparzystej oba sąsiednie czynniki $n - 1$ oraz $n + 1$ są parzyste, więc ich iloczyn również daje czynnik $4$.'
  - label: 'Krok 3 – Etap 2A: przypadek liczby parzystej n = 2m (m ∈ Z)'
    text: 'Podstawiamy $n = 2m$ do wyrażenia $M = n^2(n^2 - 1)$:'
    eq: 'M = (2m)^2 \bigl((2m)^2 - 1\bigr) = 4m^2(4m^2 - 1)'
    note: 'Liczba $m^2(4m^2 - 1)$ jest całkowita, więc dla parzystych liczb $n$ zachodzi $4 \mid M$.'
    op: 'Sprawdzamy drugi, ostatni przypadek Etapu 2: liczba nieparzysta $n = 2m + 1$ ($m \in \mathbb{Z}$)'
    why: 'Liczby postaci $2m$ i $2m + 1$ wyczerpują wszystkie liczby całkowite.'
  - label: 'Krok 4 – Etap 2B: przypadek liczby nieparzystej n = 2m + 1 (m ∈ Z)'
    text: 'Podstawiamy $n = 2m + 1$ do iloczynu $(n - 1)(n + 1)$, skąd $(2m + 1) - 1 = 2m$ oraz $(2m + 1) + 1 = 2m + 2$:'
    eq: '(n - 1)(n + 1) = 2m \cdot (2m + 2) = 4m(m + 1)'
    op: 'Mnożymy otrzymany wynik przez czynnik całkowity $n^2 = (2m + 1)^2$'
    why: 'Uwidaczniamy czynnik $4$ stojący przed wyrażeniem całkowitym dla całej liczby $M$.'
  - label: 'Krok 5 – Postać wyrażenia M w przypadku nieparzystym'
    eq: 'M = 4 \cdot m(m + 1)(2m + 1)^2'
    note: 'Liczba $m(m + 1)(2m + 1)^2$ jest całkowita, więc również dla nieparzystych liczb $n$ zachodzi $4 \mid M$.'
    op: 'Zamykamy dowód w Etapie 3: łączymy wyniki obu etapów dzięki warunkowi $\operatorname{NWD}(3, 4) = 1$'
    why: 'Skoro dwie liczby względnie pierwsze ($3$ oraz $4$) dzielą liczbę całkowitą $M$, to ich iloczyn $12$ również dzieli liczbę $M$.'
  - label: 'Krok 6 – Etap 3: wniosek końcowy'
    eq: '3 \mid M,\; 4 \mid M \;\text{ oraz }\; \operatorname{NWD}(3, 4) = 1 \implies 12 \mid M'
result: 'Dla każdej liczby całkowitej $n \in \mathbb{Z}$ wyrażenie $n^2(n^2 - 1)$ jest podzielne przez $12$.'
```

## Metoda analizy starożytnych i równoważne przekształcanie tezy

W starożytnej Grecji matematycy (m.in. Pappus z Aleksandrii) zauważyli, że bardzo często trudniej zgadnąć punkt startowy dowodu niż cofnąć się od pożądanego wyniku. Nazwali tę technikę **metodą analizy starożytnych** i rozdzielili ją na dwa wyraźne etapy:

1. **Analiza:** przyjmujemy roboczo, że badane równanie ma rozwiązanie (lub że teza jest prawdziwa), i przekształcamy je w przód w kierunku prostszej zależności. Jeśli używamy przekształceń **jednostronnych** ($\implies$), takich jak podnoszenie równania do kwadratu, dostajemy wyłącznie listę **kandydatów** – mogą wśród nich pojawić się wyniki fałszywe (tzw. pierwiastki obce).
2. **Synteza (sprawdzenie):** weryfikujemy każdego kandydata w równaniu wyjściowym (w równaniach) albo odwracamy całą kolejność kroków w dowodzie twierdzenia – zaczynając od faktu pewnego i dochodząc do tezy.

Zobacz różnicę na żywym przykładzie równania $\sqrt{x + 6} = x$:

- **Etap analizy:** zakładamy, że liczba rzeczywista $x$ spełnia równanie $\sqrt{x + 6} = x$. Podnosimy obie strony do kwadratu (przejście jednostronne $\implies$): otrzymujemy $x + 6 = x^2$, czyli $x^2 - x - 6 = 0$, a po rozkładzie $(x - 3)(x + 2) = 0$. Jedyne możliwe kandydatury to $x = 3$ oraz $x = -2$.
- **Etap syntezy (sprawdzenia):** podstawiamy obie liczby do równania wyjściowego $\sqrt{x + 6} = x$:
  - dla $x = 3$: lewa strona wynosi $\sqrt{3 + 6} = 3$, prawa strona wynosi $3$ – równość zachodzi, więc $x = 3$ **jest** rozwiązaniem;
  - dla $x = -2$: lewa strona wynosi $\sqrt{-2 + 6} = \sqrt{4}$, czyli $2$, a prawa strona wynosi $-2$ – ponieważ $2 \neq -2$, liczbę $x = -2$ **odrzucamy** jako pierwiastek obcy!

A jak wygląda to w **dowodzeniu nierówności**? W pełni uprawnioną, bardzo elegancką metodą dowodzenia jest **równoważne przekształcanie tezy**, o ile **każdy krok** jest obustronnie odwracalny ($\iff$) przy założeniach zadania! Podnoszenie nierówności do kwadratu bywa jednostronne (gdy strony mogą być ujemne), ale gdy **obie strony nierówności są nieujemne**, podnoszenie do kwadratu jest **pełną równoważnością** ($\iff$), ponieważ funkcja $f(t) = t^2$ jest ściśle rosnąca na przedziale $[0, +\infty)$.

```callout
kind: definicja
title: 'Uprawnione równoważne przekształcanie tezy'
text: |
  Aby udowodnić twierdzenie $T$ metodą równoważnego przekształcania tezy, budujesz łańcuch równoważności:

  $$
  T \iff T_1 \iff T_2 \iff \dots \iff P
  $$

  gdzie $P$ jest zdaniem prawdziwym na mocy znanej własności (na przykład nieujemności kwadratu $(a - b)^2 \ge 0$), a każda strzałka $\iff$ jest dokładnie uzasadniona (np. dodanie tego samego wyrażenia do obu stron, mnożenie przez liczbę ściśle dodatnią, podniesienie do kwadratu obu stron o znaku nieujemnym). Na końcu wyraźnie dopisujesz wniosek: skoro wszystkie przekształcenia były równoważne, a ostatnie zdanie $P$ jest prawdziwe, to prawdziwa jest również teza wyjściowa $T$.
```

Prześledź ten schemat na nierówności między średnią kwadratową a średnią arytmetyczną dwóch liczb dodatnich.

```derivation
title: 'Przykład 2 – Dowód nierówności metodą równoważnego przekształcania tezy'
intro: 'Teza: dla dowolnych liczb rzeczywistych dodatnich $a > 0$ oraz $b > 0$ zachodzi nierówność $\sqrt{\frac{a^2 + b^2}{2}} \ge \frac{a + b}{2}$.'
steps:
  - label: 'Krok 1 – Teza wyjściowa i sprawdzenie znaków obu stron'
    text: 'Ponieważ $a > 0$ i $b > 0$, wyrażenie pod pierwiastkiem jest dodatnie, a ponadto obie strony nierówności są dodatnie: $\sqrt{\frac{a^2 + b^2}{2}} > 0$ oraz $\frac{a + b}{2} > 0$.'
    eq: '\sqrt{\frac{a^2 + b^2}{2}} \ge \frac{a + b}{2}'
    op: 'Podnosimy obie strony nierówności do kwadratu (przejście równoważne $\iff$)'
    why: 'Dla liczb nieujemnych $u, v \ge 0$ zachodzi równoważność $u \ge v \iff u^2 \ge v^2$. Bez jawnego sprawdzenia nieujemności obu stron ten krok byłby niepoprawny.'
  - label: 'Krok 2 – Nierówność po podniesieniu obu stron do kwadratu'
    eq: '\frac{a^2 + b^2}{2} \ge \frac{(a + b)^2}{4}'
    op: 'Mnożymy obie strony nierówności przez liczbę dodatnią $4$ (przejście równoważne $\iff$)'
    why: 'Mnożenie przez dodatnią stałą $4$ zachowuje zwrot nierówności i uwalnia ją od ułamków.'
  - label: 'Krok 3 – Uwolnienie nierówności od mianowników'
    eq: '2(a^2 + b^2) \ge (a + b)^2'
    op: 'Opuszczamy nawias po lewej stronie i rozwijamy kwadrat sumy po prawej stronie ($\iff$)'
    why: 'Rozwinięcie obu stron pozwoli zredukować wyrazy podobne i zwinąć różnicę w pełny kwadrat.'
  - label: 'Krok 4 – Postać rozwinięta obu stron'
    eq: '2a^2 + 2b^2 \ge a^2 + 2ab + b^2'
    op: 'Odejmujemy wyrażenie $a^2 + 2ab + b^2$ od obu stron nierówności ($\iff$)'
    why: 'Przeniesienie wszystkich wyrazów na lewą stronę jest zawsze przekształceniem równoważnym.'
  - label: 'Krok 5 – Redukcja wyrazów podobnych'
    eq: 'a^2 - 2ab + b^2 \ge 0'
    op: 'Zwijamy trójmian po lewej stronie ze wzoru skróconego mnożenia $(a - b)^2 = a^2 - 2ab + b^2$ ($\iff$)'
    why: 'Otrzymujemy kwadrat liczby rzeczywistej, o którym na pewno wiemy, że jest nieujemny.'
  - label: 'Krok 6 – Nierówność wynikająca z nieujemności kwadratu'
    eq: '(a - b)^2 \ge 0'
    note: 'Nierówność $(a - b)^2 \ge 0$ jest prawdziwa dla każdych liczb rzeczywistych $a, b$ (a równość zachodzi dokładnie wtedy, gdy $a = b$). Gdybyśmy chcieli zapisać ten dowód w formie syntezy, wystarczyłoby przeczytać kroki od Kroku 6 do Kroku 1 w odwrotnej kolejności.'
result: 'Ponieważ każde przejście od Kroku 1 do Kroku 6 było równoważnością (przy założeniu $a > 0, b > 0$), a ostatnia nierówność $(a - b)^2 \ge 0$ jest prawdziwa, wyjściowa nierówność $\sqrt{\frac{a^2 + b^2}{2}} \ge \frac{a + b}{2}$ jest udowodniona.'
```

## Dowód nie wprost – potęga sprowadzenia do sprzeczności

Wyobraź sobie śledztwo detektywistyczne: podejrzany twierdzi, że o godzinie 20:00 przebywał w Krakowie. Detektyw przyjmuje to zdanie na próbę i sprawdza fakty: o godzinie 20:05 ten sam człowiek został nagrany przez kamerę w Gdańsku. Gdyby o 20:00 był w Krakowie, musiałby pokonać $500\ \text{km}$ samochodem w pięć minut – co jest fizycznie niemożliwe. Otrzymana **sprzeczność** dowodzi bez cienia wątpliwości, że założenie o pobycie w Krakowie było fałszywe!

Dokładnie tak działa **dowód nie wprost** (zwany też dowodem *przez sprowadzenie do sprzeczności* lub po łacinie *reductio ad absurdum*). Jest to metoda niezastąpiona wtedy, gdy chcemy udowodnić, że pewien obiekt **nie istnieje** (np. ułamek równy $\sqrt{3}$, całkowite rozwiązanie równania albo największa liczba pierwsza).

```callout
kind: definicja
title: 'Cztery kroki dowodu nie wprost'
text: |
  1. **Założenie nie wprost:** zachowujemy wszystkie założenia twierdzenia i dopisujemy **zaprzeczenie tezy**.
  2. **Łańcuch wnioskowań:** z przyjętych założeń wyprowadzamy kolejne bezbłędne wnioski logiczne.
  3. **Sprzeczność:** docieramy do jawnego faktu przeczącego założeniu twierdzenia, założeniu nie wprost (na przykład otrzymujemy jednocześnie $\operatorname{NWD}(p, q) = 1$ oraz $3 \mid p$ i $3 \mid q$) albo znanemu prawu matematyki (na przykład $0 = 1$).
  4. **Konkluzja:** skoro założenie zaprzeczenia tezy prowadzi do sprzeczności, zaprzeczenie tezy musi być fałszywe – zatem pierwotna teza jest prawdziwa.
```

Przeprowadźmy słynny wieloetapowy dowód nie wprost, że liczba $\sqrt{3}$ jest niewymierna. Zwróć szczególną uwagę na Krok 3: nie robimy żadnego skrótu myślowego typu „skoro $3 \mid p^2$, to oczywiście $3 \mid p$”, lecz **udowadniamy ten lemat** za pomocą dzielenia z resztą przez $3$!

```derivation
title: 'Przykład 3 – Wieloetapowy dowód nie wprost niewymierności liczby √3'
intro: 'Teza: liczba $\sqrt{3}$ jest niewymierna (nie daje się zapisać jako iloraz dwóch liczb całkowitych).'
steps:
  - label: 'Krok 1 – Założenie nie wprost z warunkiem nieskracalności'
    text: 'Przypuśćmy, że liczba $\sqrt{3}$ jest wymierna. Ponieważ $\sqrt{3} > 0$, istnieją dodatnie liczby całkowite $p, q \in \mathbb{Z}_+$ takie, że ułamek $\frac{p}{q}$ jest **nieskracalny** (czyli $\operatorname{NWD}(p, q) = 1$) oraz:'
    eq: '\sqrt{3} = \frac{p}{q}'
    op: 'Podnosimy obie strony równości do kwadratu i mnożymy przez $q^2$'
    why: 'Pozbywamy się pierwiastka i ułamka, aby przejść do równania w samych liczbach całkowitych.'
  - label: 'Krok 2 – Równanie w liczbach całkowitych'
    eq: 'p^2 = 3q^2'
    note: 'Ponieważ $q^2 \in \mathbb{Z}$, prawa strona jest wielokrotnością trójki, więc $3 \mid p^2$.'
    op: 'Udowadniamy lemat pomocniczy za pomocą dzielenia z resztą przez $3$: jeśli $3 \mid p^2$, to $3 \mid p$'
    why: 'Nie wolno tego faktu przyjąć bez uzasadnienia – sprawdzamy dwie klasy liczb niepodzielnych przez $3$, czyli $p = 3k + 1$ oraz $p = 3k + 2$ ($k \in \mathbb{Z}$).'
  - label: 'Krok 3 – Lemat z dzielenia z resztą przez 3'
    text: 'Obliczamy kwadraty liczb dających resztę $1$ lub $2$ przy dzieleniu przez $3$:'
    eq: '\begin{aligned} (3k + 1)^2 &= 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1 \\ (3k + 2)^2 &= 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1 \end{aligned}'
    note: 'Ponieważ $3k^2 + 2k \in \mathbb{Z}$ oraz $3k^2 + 4k + 1 \in \mathbb{Z}$ (a $0 \le 1 < 3$), jeśli $p$ nie dzieli się przez $3$, to z jednoznaczności dzielenia z resztą $p^2$ daje przy dzieleniu przez $3$ resztę $1 \neq 0$, więc $p^2$ nie dzieli się przez $3$. Skoro u nas $3 \mid p^2$, liczba $p$ **musi** dzielić się przez $3$.'
    op: 'Zapisujemy $p = 3m$ dla pewnej liczby $m \in \mathbb{Z}_+$ i podstawiamy do równania $p^2 = 3q^2$'
    why: 'Skoro wiemy już, że $3 \mid p$, sprawdzamy wpływ tego faktu na drugą liczbę $q$.'
  - label: 'Krok 4 – Podstawienie p = 3m do równania p² = 3q²'
    eq: '(3m)^2 = 3q^2'
    op: 'Podnosimy $3m$ do kwadratu ($9m^2$) i dzielimy obie strony przez $3$'
    why: 'Po podzieleniu przez $3$ uwidoczni się podzielność liczby $q^2$ przez $3$.'
  - label: 'Krok 5 – Wniosek o podzielności q² przez 3'
    eq: '3m^2 = q^2'
    note: 'Skoro $m^2 \in \mathbb{Z}$, zachodzi $3 \mid q^2$. Na mocy dokładnie tego samego lematu z Kroku 3 wnioskujemy, że również $3 \mid q$.'
    op: 'Zestawiamy otrzymane podzielności $3 \mid p$ i $3 \mid q$ z założeniem z Kroku 1'
    why: 'Obie liczby $p$ i $q$ mają wspólny dzielnik $3$, co łamie założenie o nieskracalności ułamka $\frac{p}{q}$.'
  - label: 'Krok 6 – Sprzeczność kończąca dowód'
    eq: '3 \mid p \;\text{ oraz }\; 3 \mid q \implies \operatorname{NWD}(p, q) \ge 3 \neq 1'
result: 'Założenie o wymierności liczby $\sqrt{3}$ doprowadziło do sprzeczności z warunkiem $\operatorname{NWD}(p, q) = 1$. Zatem liczba $\sqrt{3}$ jest niewymierna.'
```

Dopasuj problem matematyczny do najbardziej naturalnej strategii dowodowej lub rozwiązującej.

```match
title: 'Dobierz najlepszą strategię do typu problemu matematycznego'
task: 'Połącz każdy problem matematyczny z najbardziej odpowiednią metodą rozwiązania lub dowodu.'
pairs:
  - { left: 'Wykazanie, że dla każdego $n \in \mathbb{Z}$ liczba $n^3 - n$ dzieli się przez $6$', right: 'Dowód wprost z rozkładem na czynniki i klasami reszt' }
  - { left: 'Wykazanie, że liczba $\sqrt{5}$ nie jest liczbą wymierną', right: 'Dowód nie wprost z założeniem nieskracalności ułamka' }
  - { left: 'Rozwiązanie równania z pierwiastkiem $\sqrt{3x + 4} = x$', right: 'Metoda analizy starożytnych z obowiązkową syntezą (sprawdzeniem)' }
  - { left: 'Udowodnienie nierówności dla liczb dodatnich przez obustronne podniesienie do kwadratu', right: 'Równoważne przekształcanie tezy z jawną weryfikacją znaków stron' }
```

```callout
kind: wskazowka
title: 'Lista kontrolna przed oddaniem dowodu na maturze rozszerzonej'
text: |
  - **Kierunek strzałek:** jeśli przekształcasz tezę, każdy krok musi być równoważnością ($\iff$). Jednostronne wynikanie ($\implies$) od tezy do prawdy **nie jest dowodem**.
  - **Synteza po analizie:** gdy rozwiązujesz równanie metodą analizy starożytnych (podnosząc do kwadratu lub mnożąc przez wyrażenie z niewiadomą), **zawsze** podstaw wszystkich kandydatów do równania wyjściowego.
  - **Zero skrótów przy podzielności:** zawsze określ dziedzinę nowych liter ($k, m \in \mathbb{Z}$), wyłącz dzielnik przed nawias i uzasadnij względną pierwszość dzielników ($\operatorname{NWD}(a, b) = 1$).
  - **Poprawne zaprzeczenie w dowodzie nie wprost:** zaprzeczeniem zdania „jeśli $A$, to $B$” jest zdanie „zachodzi $A$ **oraz jednocześnie** nie zachodzi $B$” (nigdy „jeśli nie $A$, to nie $B$”).
```

## Zadania do samodzielnego rozwiązania

Zanim odsłonisz rozwiązania, spróbuj zapisać kompletny dowód każdego z trzech zadań na kartce, dbając o to, aby przy każdym przejściu umieć odpowiedzieć na pytanie: *„Dlaczego ten krok jest uprawniony?”*.

```reveal
title: 'Zadanie 1 – Dowód nie wprost z dzieleniem z resztą (brak rozwiązań całkowitych)'
prompt: 'Udowodnij nie wprost, że równanie $x^2 - 4y = 3$ nie ma żadnego rozwiązania w zbiorze liczb całkowitych $x, y \in \mathbb{Z}$.'
hint: 'Załóż nie wprost, że istnieją liczby całkowite $x, y \in \mathbb{Z}$ spełniające równanie $x^2 - 4y = 3$. Przenieś $4y$ na prawą stronę, aby odczytać resztę z dzielenia $x^2$ przez $4$, a potem sprawdź możliwe reszty kwadratu liczby całkowitej dla przypadków $x = 2k$ oraz $x = 2k + 1$.'
steps:
  - label: 'Krok 1 – Założenie nie wprost'
    text: 'Przypuśćmy, że istnieją liczby całkowite $x, y \in \mathbb{Z}$ spełniające badane równanie:'
    eq: 'x^2 - 4y = 3'
    op: 'Dodajemy $4y$ do obu stron równania'
    why: 'Zapisanie równania w postaci $x^2 = 4y + 3$ ujawnia, jaką resztę musiałby dawać kwadrat $x^2$ przy dzieleniu przez $4$.'
  - label: 'Krok 2 – Postać równania ujawniająca resztę modulo 4'
    eq: 'x^2 = 4y + 3'
    note: 'Ponieważ $y \in \mathbb{Z}$ oraz $0 \le 3 < 4$, z jednoznaczności dzielenia z resztą liczba $x^2$ musiałaby dawać przy dzieleniu przez $4$ resztę $3$.'
    op: 'Badamy wszystkie możliwe reszty z dzielenia $x^2$ przez $4$, rozbijając $x \in \mathbb{Z}$ na liczby parzyste ($x = 2k$) i nieparzyste ($x = 2k + 1$)'
    why: 'Każda liczba całkowita $x$ jest parzysta albo nieparzysta, więc sprawdzenie tych dwóch klas wyczerpuje cały zbiór $\mathbb{Z}$.'
  - label: 'Krok 3 – Przypadek 1: x jest liczbą parzystą (x = 2k, k ∈ Z)'
    eq: 'x^2 = (2k)^2 = 4k^2 + 0'
    note: 'Ponieważ $k^2 \in \mathbb{Z}$, kwadrat liczby parzystej daje przy dzieleniu przez $4$ resztę $0$.'
    op: 'Sprawdzamy drugi przypadek: liczba $x$ jest nieparzysta ($x = 2k + 1$, $k \in \mathbb{Z}$)'
    why: 'Po rozwinięciu kwadratu $(2k + 1)^2$ wyłączymy liczbę $4$ przed nawias, aby wyznaczyć resztę.'
  - label: 'Krok 4 – Przypadek 2: rozwinięcie kwadratu liczby nieparzystej (x = 2k + 1, k ∈ Z)'
    eq: 'x^2 = (2k + 1)^2 = 4k^2 + 4k + 1'
    op: 'Wyłączamy czynnik $4$ przed nawias z dwóch pierwszych składników'
    why: 'Wyrażenie $k^2 + k$ jest liczbą całkowitą, więc uwidocznimy dokładną resztę z dzielenia przez $4$.'
  - label: 'Krok 5 – Przypadek 2: wyznaczenie reszty z dzielenia przez 4'
    eq: 'x^2 = 4(k^2 + k) + 1'
    note: 'Ponieważ $k^2 + k \in \mathbb{Z}$, kwadrat liczby nieparzystej daje przy dzieleniu przez $4$ resztę $1$.'
    op: 'Porównujemy zbiór możliwych reszt $\{0, 1\}$ z wymaganą resztą $3$ z Kroku 2'
    why: 'Z twierdzenia o jednoznaczności reszty z dzielenia przez $4$ ta sama liczba całkowita $x^2$ nie może dawać jednocześnie reszty $3$ oraz reszty należącej do $\{0, 1\}$.'
  - label: 'Krok 6 – Sprzeczność'
    eq: '3 \notin \{0, 1\}'
result: 'Założenie o istnieniu całkowitego rozwiązania doprowadziło do sprzeczności. Równanie $x^2 - 4y = 3$ nie ma żadnych rozwiązań w zbiorze liczb całkowitych.'
```

```reveal
title: 'Zadanie 2 – Równoważne przekształcanie tezy w nierówności z warunkiem'
prompt: 'Wykaż, że dla dowolnych liczb rzeczywistych dodatnich $a > 0$ oraz $b > 0$ spełniających warunek $a + b = 1$ zachodzi nierówność $\frac{1}{a} + \frac{1}{b} \ge 4$. Określ także, dla jakich wartości $a$ i $b$ zachodzi w tej nierówności równość.'
hint: 'Sprowadź lewą stronę do wspólnego mianownika $ab$ lub pomnóż obie strony przez dodatni iloczyn $ab > 0$, wykorzystaj założenie $a + b = 1$ (pamiętając, że $1 = (a + b)^2$), a następnie zwiń nierówność w kwadrat różnicy.'
steps:
  - label: 'Krok 1 – Teza wyjściowa przy założeniach a > 0, b > 0, a + b = 1'
    eq: '\frac{1}{a} + \frac{1}{b} \ge 4'
    op: 'Mnożymy obie strony nierówności przez iloczyn $ab$ (przejście równoważne $\iff$)'
    why: 'Ponieważ z założenia $a > 0$ i $b > 0$, iloczyn $ab$ jest ściśle dodatni ($ab > 0$), więc mnożenie przez $ab$ nie zmienia zwrotu nierówności i jest obustronnie odwracalne.'
  - label: 'Krok 2 – Postać bez ułamków'
    eq: 'b + a \ge 4ab'
    op: 'Zastępujemy lewą stronę $a + b$ liczbą $1$, a następnie zapisujemy $1$ jako $(a + b)^2$ (korzystając z założenia $a + b = 1$)'
    why: 'Podstawienie równego wyrażenia zachowuje równoważność ($\iff$), a zapis $(a + b)^2$ wyrównuje stopień obu stron nierówności do drugiego.'
  - label: 'Krok 3 – Wykorzystanie warunku a + b = 1 do ujednorodnienia stopni'
    eq: '(a + b)^2 \ge 4ab'
    op: 'Rozwijamy kwadrat sumy $(a + b)^2$ i odejmujemy $4ab$ od obu stron ($\iff$)'
    why: 'Przeniesienie $4ab$ na lewą stronę zredukuje wyraz $2ab - 4ab$ do $-2ab$, tworząc kwadrat różnicy.'
  - label: 'Krok 4 – Redukcja wyrazów podobnych po lewej stronie'
    eq: 'a^2 - 2ab + b^2 \ge 0'
    op: 'Zwijamy lewą stronę w kwadrat różnicy ($\iff$)'
    why: 'Kwadrat dowolnej liczby rzeczywistej jest zawsze nieujemny.'
  - label: 'Krok 5 – Nierówność wynikająca z nieujemności kwadratu i warunek równości'
    eq: '(a - b)^2 \ge 0'
    note: 'Równość zachodzi wtedy i tylko wtedy, gdy $a - b = 0$, czyli $a = b$. W połączeniu z warunkiem $a + b = 1$ daje to $a = b = \frac{1}{2}$.'
result: 'Wszystkie przejścia były równoważne przy założeniach $a > 0$, $b > 0$, $a + b = 1$, a ostatnia nierówność $(a - b)^2 \ge 0$ jest prawdziwa, więc teza jest udowodniona. Równość zachodzi dokładnie dla $a = \frac{1}{2}$ i $b = \frac{1}{2}$.'
```

```reveal
title: 'Zadanie 3 – Metoda analizy starożytnych dla równania z pierwiastkiem'
prompt: 'Rozwiąż w zbiorze liczb rzeczywistych równanie $\sqrt{3x + 4} = x$ metodą analizy starożytnych, wyraźnie oddzielając etap analizy (wyznaczenie kandydatów) od etapu syntezy (sprawdzenia kandydatów w równaniu wyjściowym).'
hint: 'W etapie analizy załóż, że $x$ spełnia równanie, podnieś obie strony do kwadratu (pamiętając, że to przejście jednostronne $\implies$) i rozwiąż otrzymane równanie kwadratowe. Następnie w etapie syntezy podstaw obie otrzymane liczby z powrotem do $\sqrt{3x + 4} = x$.'
steps:
  - label: 'Krok 1 – Etap analizy: założenie istnienia rozwiązania'
    text: 'Załóżmy, że pewna liczba rzeczywista $x$ spełnia równanie wyjściowe:'
    eq: '\sqrt{3x + 4} = x'
    op: 'Podnosimy obie strony równania do kwadratu (wynikanie jednostronne $\implies$)'
    why: 'Usuwamy pierwiastek, ale ponieważ podnoszenie do kwadratu może wprowadzić pierwiastki obce (dla ujemnych wartości $x$), wynik będziemy musieli bezwzględnie sprawdzić w etapie syntezy.'
  - label: 'Krok 2 – Równanie po podniesieniu do kwadratu'
    eq: '3x + 4 = x^2'
    op: 'Przenosimy wszystkie wyrazy na jedną stronę równania'
    why: 'Sprowadzamy równanie do standardowej postaci równania kwadratowego $ax^2 + bx + c = 0$.'
  - label: 'Krok 3 – Postać ogólna równania kwadratowego'
    eq: 'x^2 - 3x - 4 = 0'
    op: 'Rozkładamy trójmian na czynniki liniowe (wyróżnik $\Delta = (-3)^2 - 4 \cdot 1 \cdot (-4) = 25$)'
    why: 'Postać iloczynowa natychmiast wskazuje wszystkie możliwe kandydatury na rozwiązania.'
  - label: 'Krok 4 – Wyznaczenie kandydatów z etapu analizy'
    eq: '(x - 4)(x + 1) = 0 \implies x = 4 \;\text{ lub }\; x = -1'
    op: 'Przechodzimy do etapu syntezy: sprawdzamy kandydata $x = 4$ w równaniu wyjściowym $\sqrt{3x + 4} = x$'
    why: 'Tylko bezpośrednie podstawienie do pierwotnego równania rozstrzyga, czy kandydat rzeczywiście je spełnia.'
  - label: 'Krok 5 – Synteza dla x = 4'
    eq: 'L = \sqrt{3 \cdot 4 + 4} = \sqrt{16} = 4'
    note: 'Lewa strona wynosi $4$ i jest równa prawej stronie $P = 4$, więc liczba $x = 4$ jest rozwiązaniem równania.'
    op: 'Sprawdzamy drugiego kandydata $x = -1$ w równaniu wyjściowym $\sqrt{3x + 4} = x$'
    why: 'Musimy zweryfikować każdego kandydata wyznaczonego podczas analizy.'
  - label: 'Krok 6 – Synteza dla x = −1'
    eq: 'L = \sqrt{3 \cdot (-1) + 4} = \sqrt{1} = 1'
    note: 'Lewa strona wynosi $1$, natomiast prawa strona wynosi $P = -1$. Ponieważ $1 \neq -1$, liczba $x = -1$ jest pierwiastkiem obcym i zostaje odrzucona.'
result: 'Jedynym rozwiązaniem równania $\sqrt{3x + 4} = x$ w zbiorze liczb rzeczywistych jest liczba $x = 4$.'
```

## Sprawdź się

```quiz
title: 'Strategie wieloetapowych dowodów matematycznych'
questions:
  - question: 'Dlaczego w dowodzie nierówności wolno rozpocząć od tezy i przekształcać ją łańcuchem równoważności ($\iff$) do zdania prawdziwego na mocy znanej własności, a nie wolno kończyć dowodu łańcuchem jednostronnych wynikań ($\implies$)?'
    options:
      - text: 'Ponieważ znak $\implies$ jest zarezerwowany wyłącznie dla geometrii, a w algebrze używa się tylko znaku $\iff$.'
        feedback: 'Oba znaki logiczne ($\implies$ oraz $\iff$) stosuje się w każdym dziale matematyki – kluczowa jest ich wartość logiczna, a nie dział.'
      - text: 'Ponieważ przekształcenia jednostronne zawsze zmieniają zwrot nierówności na przeciwny.'
        feedback: 'Jednostronne przejście nie musi zmieniać zwrotu: z $1 < 2$ po podniesieniu do kwadratu dostajemy $1 < 4$ – zwrot zostaje, a z $-2 < 1$ dostajemy $4 > 1$ – zwrot się zmienia. Kłopot jest inny: z fałszywego $-1 = 1$ podniesienie do kwadratu daje prawdziwe $1 = 1$.'
      - text: 'Ponieważ ze zdania fałszywego można jednostronnym wynikaniem ($\implies$) dojść do zdania prawdziwego, natomiast łańcuch równoważności ($\iff$) gwarantuje, że prawdziwość ostatniego zdania pociąga prawdziwość tezy wyjściowej.'
        correct: true
      - text: 'Ponieważ w dowodzie równoważnym nie trzeba sprawdzać założeń o znakach wyrażeń.'
        feedback: 'Wręcz przeciwnie – w dowodzie równoważnym sprawdzenie założeń (np. dodatniości czynnika, przez który mnożymy) jest niezbędne, aby dany krok był prawdziwą równoważnością.'
    explanation: |
      Z fałszywej równości $-1 = 1$ podniesienie do kwadratu (jednostronne wynikanie $\implies$) daje prawdziwą równość $1 = 1$. Dlatego wyjście od tezy i dojście do prawdy strzałką $\implies$ niczego nie dowodzi. Dopiero gdy każdy krok jest odwracalny ($\iff$), możemy wrócić od zdania prawdziwego do tezy.
  - question: 'W wieloetapowym dowodzie wprost wykazano już, że liczba całkowita $M$ jest podzielna przez dodatnią liczbę całkowitą $a$ oraz przez dodatnią liczbę całkowitą $b$. Jaki dodatkowy warunek gwarantuje, że liczba $M$ jest podzielna przez iloczyn $a \cdot b$?'
    options:
      - text: 'Liczby $a$ i $b$ są względnie pierwsze, czyli $\operatorname{NWD}(a, b) = 1$.'
        correct: true
      - text: 'Liczby $a$ i $b$ są różne, czyli $a \neq b$.'
        feedback: 'Liczba $M = 12$ dzieli się przez różne liczby $a = 4$ i $b = 6$, ale nie dzieli się przez ich iloczyn $4 \cdot 6 = 24$, ponieważ $\operatorname{NWD}(4, 6) = 2 \neq 1$.'
      - text: 'Obie liczby $a$ i $b$ są parzyste.'
        feedback: 'Dwie liczby parzyste mają co najmniej wspólny dzielnik $2$, więc nigdy nie są względnie pierwsze (np. $M = 4$ dzieli się przez $2$ i przez $4$, ale nie przez $8$).'
      - text: 'Nie potrzeba żadnego dodatkowego warunku – twierdzenie działa dla wszystkich $a, b \in \mathbb{Z}_+$.'
        feedback: 'Kontrprzykład: liczba $6$ dzieli się przez $2$ oraz przez $6$, a nie dzieli się przez $12$.'
    explanation: |
      Rozkład liczby $M$ na czynniki pierwsze musi zawierać wszystkie czynniki pierwsze dzielnika $a$ oraz wszystkie czynniki pierwsze dzielnika $b$. Dopiero gdy $a$ i $b$ nie mają wspólnych dzielników pierwszych ($\operatorname{NWD}(a, b) = 1$), zbiory tych czynników nie nakładają się na siebie i cały iloczyn $a \cdot b$ dzieli liczbę $M$.
  - question: 'Chcemy udowodnić **nie wprost** twierdzenie: *„Dla każdej liczby całkowitej $n$, jeśli liczba $n^2$ jest parzysta, to liczba $n$ jest parzysta”*. Które zdanie stanowi poprawne założenie nie wprost?'
    options:
      - text: 'Dla każdej liczby całkowitej $n$, jeśli liczba $n^2$ jest nieparzysta, to liczba $n$ jest nieparzysta.'
        feedback: 'To zdanie nie jest zaprzeczeniem twierdzenia, lecz innym twierdzeniem (odwrotnym do przeciwstawnego).'
      - text: 'Dla każdej liczby całkowitej $n$ liczba $n^2$ jest nieparzysta.'
        feedback: 'To zdanie jest fałszywe (kontrprzykład: dla $n = 2$ mamy $n^2 = 4$), a ponadto nie jest zaprzeczeniem badanej implikacji.'
      - text: 'Istnieje liczba całkowita $n$ taka, że liczba $n$ jest parzysta, a liczba $n^2$ jest nieparzysta.'
        feedback: 'Zamieniono role założenia i tezy – zaprzeczeniem „jeśli $A$, to $B$” jest „$A$ oraz nie $B$”, a nie „$B$ oraz nie $A$”.'
      - text: 'Istnieje liczba całkowita $n$ taka, że liczba $n^2$ jest parzysta, a jednocześnie liczba $n$ jest nieparzysta.'
        correct: true
    explanation: |
      Zaprzeczeniem zdania ogólnego „dla każdego $n$: jeśli $A(n)$, to $B(n)$” jest zdanie egzystencjalne „istnieje $n$ takie, że zachodzi założenie $A(n)$ i jednocześnie nie zachodzi teza $B(n)$”. Tutaj $A(n)$ to „$n^2$ jest parzyste”, a zaprzeczeniem $B(n)$ jest „$n$ jest nieparzyste”.
  - question: 'Rozwiązując równanie $\sqrt{x + 2} = x$ metodą analizy starożytnych, podnosimy obie strony do kwadratu i otrzymujemy równanie $x^2 - x - 2 = 0$, którego pierwiastkami są $x = -1$ oraz $x = 2$. Co rozstrzyga etap syntezy (sprawdzenia)?'
    options:
      - text: 'Obie liczby $x = -1$ i $x = 2$ są rozwiązaniami równania, ponieważ spełniają równanie kwadratowe.'
        feedback: 'Spełnianie równania po podniesieniu do kwadratu nie wystarcza – przejście $\sqrt{x + 2} = x \implies x + 2 = x^2$ jest jednostronne i może dopisać pierwiastki obce.'
      - text: 'Jedynym rozwiązaniem jest $x = 2$, ponieważ dla $x = -1$ lewa strona wynosi $\sqrt{1} = 1$, a prawa strona wynosi $-1$.'
        correct: true
      - text: 'Równanie nie ma żadnych rozwiązań, ponieważ jeden z kandydatów okazał się ujemny.'
        feedback: 'Odrzucenie jednego pierwiastka obcego ($x = -1$) nie przekreśla pozostałych kandydatów – liczbę $x = 2$ sprawdzamy niezależnie.'
      - text: 'Jedynym rozwiązaniem jest $x = -1$, ponieważ dla $x = 2$ wyrażenie pod pierwiastkiem jest dodatnie.'
        feedback: 'Wyrażenie pod pierwiastkiem musi być nieujemne! Dla $x = 2$ mamy $\sqrt{2 + 2} = \sqrt{4}$, czyli $2$, więc równość $L = P$ zachodzi. Natomiast dla $x = -1$ lewa strona wynosi $1$, a prawa $-1$ ($1 \neq -1$), więc to właśnie $x = -1$ jest pierwiastkiem obcym.'
    explanation: |
      Sprawdzamy obu kandydatów bezpośrednio w równaniu wyjściowym $\sqrt{x + 2} = x$.

      Dla $x = 2$:

      $$
      L = \sqrt{2 + 2} = 2
      $$

      Lewa strona jest równa prawej stronie ($P = 2$), więc $x = 2$ spełnia równanie.

      Dla $x = -1$:

      $$
      L = \sqrt{-1 + 2} = 1
      $$

      Lewa strona wynosi $1$, a prawa strona wynosi $P = -1$. Ponieważ $1 \neq -1$, liczba $x = -1$ jest pierwiastkiem obcym, a jedynym rozwiązaniem równania wyjściowego jest $x = 2$.
```

## Podsumowanie

- **Dowód wprost i dzielenie z resztą:** rozbicie nieskończonego zbioru liczb całkowitych $\mathbb{Z}$ na skończoną liczbę klas reszt ($dk, dk + 1, \dots, dk + d - 1$) w połączeniu z rozkładem na czynniki pozwala udowadniać złożone własności podzielności w kilku przejrzystych etapach.
- **Łączenie dzielników wymaga względnej pierwszości:** podzielność liczby całkowitej $M$ przez $a$ oraz przez $b$ gwarantuje podzielność liczby $M$ przez iloczyn $a \cdot b$ dokładnie wtedy, gdy $\operatorname{NWD}(a, b) = 1$.
- **Metoda analizy starożytnych wymaga syntezy:** jednostronne przekształcenia równania ($\implies$, na przykład podniesienie do kwadratu) wyznaczają jedynie zbiór kandydatów – dopiero sprawdzenie w równaniu wyjściowym oddziela prawdziwe rozwiązania od pierwiastków obcych.
- **Równoważne przekształcanie tezy jest pełnoprawnym dowodem:** pod warunkiem, że przy założeniach zadania każdy krok jest obustronnie odwracalny ($\iff$) i na końcu docieramy do zdania prawdziwego na mocy znanej własności algebraicznej lub arytmetycznej.
- **Dowód nie wprost:** gdy chcesz udowodnić nieistnienie obiektu (jak wymiernego zapisu liczby $\sqrt{3}$ lub całkowitego rozwiązania równania $x^2 - 4y = 3$), przyjmij zaprzeczenie tezy i wyprowadź jawną sprzeczność z założeniami lub prawami arytmetyki.
