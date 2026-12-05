---
title: 'Nierówności z wartością bezwzględną: definicja, interpretacja i metoda przedziałów krok po kroku'
requirements: ["III.4"]
minutes: 50
status: recenzja
goals:
  - odróżnisz nierówności, które rozwiązujesz od razu z interpretacji odległości, od nierówności wymagających metody przedziałów,
  - poprawnie zastosujesz definicję algebraiczną wartości bezwzględnej bez pułapki minusa przed nawiasem,
  - podzielisz oś liczbową na rozłączne strefy znaków, rozwiążesz nierówności liniowe w każdej strefie i zastosujesz filtr części wspólnej,
  - połączysz wyniki ze wszystkich stref sumą zbiorów oraz poprawnie zinterpretujesz nierówność tożsamościową lub sprzeczną wewnątrz strefy.
keywords: [wartość bezwzględna, nierówność z wartością bezwzględną, metoda przedziałów, miejsca zerowe, strefy znaków, część wspólna przedziałów, suma przedziałów]
---

## Kiedy wystarczy odległość na osi, a kiedy potrzebujesz metody przedziałów?

W zakresie podstawowym wartość bezwzględną kojarzysz przede wszystkim z odległością na osi liczbowej. Gdy widzisz nierówność

$$
\lvert x - 2 \rvert < 5
$$

jej prawa strona jest **stałą liczbą dodatnią** $5$. Pytasz więc po prostu o wszystkie liczby $x$, których odległość od punktu $2$ jest mniejsza od $5$. Jednym spojrzeniem na oś liczbową odczytujesz wynik: $x \in (-3;\; 7)$.

Spójrz teraz na dwie inne nierówności, które pojawiają się w zakresie rozszerzonym:

$$
\lvert 2x - 4 \rvert \le x + 1
$$

oraz

$$
\lvert 2x - 4 \rvert - \lvert x + 1 \rvert \le 3
$$

Dlaczego w żadnej z tych dwóch nierówności metoda „środka i stałego promienia” nie zadziała od razu?
- W pierwszej nierówności $\lvert 2x - 4 \rvert \le x + 1$ niewiadoma $x$ stoi **po obu stronach**. Prawa strona $x + 1$ nie jest stałym promieniem – dla jednych liczb $x$ jest dodatnia, a dla innych ujemna.
- W drugiej nierówności $\lvert 2x - 4 \rvert - \lvert x + 1 \rvert \le 3$ występują **dwie wartości bezwzględne** o różnych współczynnikach przy $x$ i ze znakiem odejmowania pomiędzy nimi. Nie da się tu wskazać jednego środka i jednego promienia.

Potrzebujemy uniwersalnej metody algebraicznej, która bez zgadywania rozwiąże każdą nierówność liniową z jedną, dwiema lub nawet trzema wartościami bezwzględnymi. Tą metodą jest **metoda przedziałów**.

```recap
title: Zanim zaczniesz – przypomnij sobie fundamenty
prompt: Wybierz kartę, jeśli chcesz szybko odświeżyć definicję odległościową, proste nierówności z jednym modułem albo zapis i działania na przedziałach.
tabs:
  - label: Wartość bezwzględna jako odległość
    text: 'Wartość bezwzględna $\lvert x - a \rvert$ oznacza odległość liczby $x$ od liczby $a$ na osi liczbowej. Dla samej liczby $a$ zachodzi $\lvert a \rvert \ge 0$, przy czym $\lvert a \rvert = 0$ wtedy i tylko wtedy, gdy $a = 0$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/wartosc-bezwzgledna-jako-odleglosc
    linkLabel: Otwórz lekcję o wartości bezwzględnej jako odległości
  - label: Proste nierówności z jednym modułem
    text: 'Dla stałej dodatniej $r > 0$ nierówność $\lvert x - a \rvert < r$ opisuje przedział otwarty $(a - r;\; a + r)$, natomiast nierówność $\lvert x - a \rvert \ge r$ opisuje sumę przedziałów $(-\infty;\; a - r] \cup [a + r;\; +\infty)$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/rownania-i-nierownosci-z-wartoscia-bezwzgledna
    linkLabel: Otwórz lekcję o prostych równaniach i nierównościach z modułem
  - label: Zapis przedziałów liczbowych
    text: 'Nawias okrągły $($ lub $)$ oznacza kraniec **otwarty** (liczba nie należy do zbioru), a nawias kwadratowy $[$ lub $]$ oznacza kraniec **domknięty** (liczba należy do zbioru). Uwaga notacyjna: w tym podręczniku zapis $[a;\; b]$ oznacza dokładnie ten sam przedział domknięty co zapis $\langle a;\; b \rangle$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-i-5
    linkLabel: Otwórz lekcję o przedziałach na osi liczbowej
  - label: Część wspólna i suma zbiorów
    text: 'Część wspólna $A \cap B$ zawiera wyłącznie liczby należące **jednocześnie** do zbioru $A$ oraz do zbioru $B$. Suma $A \cup B$ zawiera wszystkie liczby należące do **co najmniej jednego** ze zbiorów $A$ lub $B$.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/dzialania-na-przedzialach
    linkLabel: Otwórz lekcję o działaniach na przedziałach
```

## Definicja algebraiczna modułu – dlaczego zapis −w nie oznacza liczby ujemnej?

Cała metoda przedziałów opiera się na jednym, niezwykle precyzyjnym wzorze – definicji algebraicznej wartości bezwzględnej.

```callout
kind: definicja
title: Definicja algebraiczna wartości bezwzględnej
text: |
  Dla dowolnego wyrażenia algebraicznego $w$:

  $$
  \lvert w \rvert = \begin{cases} w, & \text{gdy } w \ge 0 \\ -w, & \text{gdy } w < 0 \end{cases}
  $$

  Jeśli wyrażenie $w$ jest nieujemne, opuszczamy kreski modułu bez zmiany znaku. Jeśli wyrażenie $w$ jest ujemne, opuszczamy kreski modułu i **stawiamy znak minus przed całym wyrażeniem zapisanym w nawiasie**.
```

```callout
kind: uwaga
title: 'Rozbrajamy największą pułapkę: zapis −w nie jest liczbą ujemną!'
text: |
  Patrząc na definicję $\lvert w \rvert = -w$ dla $w < 0$, łatwo pomyśleć: „Przecież wartość bezwzględna nie może być ujemna!”.
  Znak minus przed literą $w$ **nie oznacza, że liczba jest ujemna** – oznacza **liczbę przeciwną do $w$**.
  - Jeśli $w = -5$ (liczba ujemna), to liczba przeciwna $-w$ jest równa $-(-5) = +5$, czyli jest **dodatnia**.
  - Jeśli $w = 2x - 4$ oraz podstawisz $x = 0$, to wyrażenie $2x - 4$ ma wartość $-4 < 0$. Wtedy wyrażenie $-(2x - 4)$ ma wartość $-(-4) = +4 > 0$, a dokładnie tyle wynosi $\lvert 2 \cdot 0 - 4 \rvert = \lvert -4 \rvert = 4$.
```

Zanim przejdziemy do algorytmu, upewnij się, że dwa kluczowe nawyki rachunkowe z zakresu podstawowego masz w małym palcu: opuszczanie nawiasów ze znakiem minus oraz odwracanie znaku nierówności przy dzieleniu przez liczbę ujemną.

```recap
title: Zanim zdejmiesz moduły – minus przed nawiasem i znak nierówności
prompt: Jeśli zdarza się zgubić znak przy opuszczaniu nawiasu albo zapomnieć o odwróceniu nierówności, rozwiń te dwie karty.
tabs:
  - label: Minus przed nawiasem i podwójny minus
    text: 'Minus przed nawiasem zmienia znak **każdego** składnika w środku nawiasu: $-(2x - 4) = -2x + 4$. Szczególnie uważaj przy odejmowaniu modułu, gdy wyrażenie pod modułem jest ujemne: $-\lvert x + 1 \rvert$ zamienia się w $-\bigl(-(x + 1)\bigr) = +(x + 1) = x + 1$. Dlatego zdejmując moduł, **zawsze** zapisuj wyrażenie w nawiasie!'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Przypomnij opuszczanie nawiasów i kolejność działań
  - label: Odwracanie zwrotu nierówności liniowej
    text: 'Gdy mnożysz lub dzielisz obie strony nierówności przez liczbę **dodatnią**, zwrot nierówności pozostaje bez zmian. Gdy mnożysz lub dzielisz obie strony przez liczbę **ujemną**, zwrot nierówności **odwraca się** na przeciwny: $\le$ zmienia się w $\ge$, a $<$ zmienia się w $>$. Przykład: z $-3x \le -3$ po podzieleniu przez $-3$ dostajesz $x \ge 1$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Przypomnij rozwiązywanie nierówności liniowych
```

## Pięć kroków metody przedziałów

Dlaczego metoda przedziałów działa zawsze? Wyrażenie liniowe z niezerowym współczynnikiem przy $x$, takie jak $2x - 4$ czy $x + 1$, zmienia znak **wyłącznie w swoim miejscu zerowym**. Jeśli podzielisz całą oś liczbową na strefy wyznaczone przez miejsca zerowe wszystkich wyrażeń spod modułów, to wewnątrz każdej strefy każde wyrażenie ma już **jeden, stały znak**. Wtedy wolno zdjąć wszystkie moduły i rozwiązać zwykłą nierówność liniową.

```steps
title: Pięciokrokowy algorytm metody przedziałów
steps:
  - icon: 1️⃣
    title: Wyznacz miejsca zerowe wyrażeń pod modułami
    text: 'Przyrównaj każde wyrażenie stojące wewnątrz wartości bezwzględnej do zera i rozwiąż otrzymane równania liniowe. Ustaw znalezione miejsca zerowe rosnąco na osi liczbowej.'
  - icon: 2️⃣
    title: Podziel oś na rozłączne przedziały bez dziur
    text: 'Jedno miejsce zerowe $x_0$ dzieli oś $\mathbb{R}$ na dwie strefy: $(-\infty;\; x_0)$ oraz $[x_0;\; +\infty)$. Dwa różne miejsca zerowe $x_1 < x_2$ dzielą oś na trzy strefy: $(-\infty;\; x_1)$, $[x_1;\; x_2)$ oraz $[x_2;\; +\infty)$. Zauważ, że każdy punkt graniczny domykamy w **jednym** z dwóch sąsiednich przedziałów (tu zawsze od lewej strony). Dzięki domknięciu każdego punktu granicznego dokładnie w jednym przedziale pokrywamy całą oś $\mathbb{R}$ bez dziur, a w samym punkcie zerowania $w$ i $-w$ są równe $0$, więc wybór przedziału nie zmienia wyniku.'
  - icon: 3️⃣
    title: Sprawdź znaki liczbą próbną i zdejmij moduły w nawiasie
    text: 'Z wnętrza każdej strefy wybierz jedną wygodną liczbę próbną (na przykład $0$, $-2$ albo $3$) i sprawdź znak każdego wyrażenia pod modułem. Gdy wyrażenie jest nieujemne, przepisujesz je w nawiasie ze znakiem $+$; gdy jest ujemne, przepisujesz je w nawiasie ze znakiem $-$. Nigdy nie pomijaj nawiasu!'
  - icon: 4️⃣
    title: Rozwiąż nierówność liniową i weź część wspólną (∩) ze strefą
    text: 'Otrzymaną nierówność liniową rozwiązujesz standardowo (pamiętając o odwracaniu znaku przy dzieleniu przez liczbę ujemną!). Następnie **obowiązkowo** wyznaczasz **część wspólną ($\cap$)** otrzymanego zbioru z badaną strefą. Dlaczego? Ponieważ postać bez modułów z danym układem znaków była prawdziwa **wyłącznie** dla liczb $x$ należących do tej jednej strefy.'
  - icon: 5️⃣
    title: Połącz wyniki ze wszystkich stref sumą zbiorów (∪)
    text: 'Ostateczny zbiór rozwiązań to **suma ($\cup$)** rozwiązań cząstkowych ze wszystkich stref: $S = S_{\text{I}} \cup S_{\text{II}}$ (lub $S_{\text{I}} \cup S_{\text{II}} \cup S_{\text{III}}$). Dlaczego suma? Bo szukamy wszystkich liczb $x$, które spełniają nierówność w strefie I **lub** w strefie II **lub** w strefie III. Jeśli sąsiednie kawałki stykają się w punkcie należącym do jednego z nich (np. $[0;\; 2) \cup [2;\; 8]$), sklejamy je w jeden przedział $[0;\; 8]$.'
done: Ten sam pięciokrokowy schemat prowadzi bezbłędnie od jednego modułu aż do dowolnej liczby modułów!
```

## Pierwszy przykład: jeden moduł z niewiadomą x po obu stronach

Zastosujmy najpierw metodę przedziałów do nierówności z jedną wartością bezwzględną, w której niewiadoma $x$ występuje po obu stronach. Zwróć uwagę na każdy pojedynczy krok rachunkowy oraz na rolę części wspólnej i sumy. Najpierw zobacz obie strony nierówności jako wykresy – i to, dlaczego w każdej strefie trzeba wziąć część wspólną.

```scene
model: matematyka/dwa-moduly-lamana
title: 'Metoda przedziałów na wykresie: |2x − 4| ≤ x + 1'
caption: 'Biały wykres to lewa strona, zielona prosta – prawa (przesuwasz ją za kółko albo suwakiem). Przyciskami „Strefa” wybierasz strefę: jej wzór bez modułu biegnie fioletową przerywaną prostą przez cały rysunek, fioletowa półprosta pod tabelką znaków to rozwiązanie samego wzoru, a na osi $x$ zostaje część wspólna ze strefą.'
height: 480
params: { typ: jeden, a: 2, k1: 2, m: 1, c: 1, rel: '<=', od: -2, do: 8, strefa: 0 }
controls:
  - id: strefa
    label: Strefa
    type: choice
    value: 0
    options: [{ value: 0, label: 'obie (suma)' }, { value: 1, label: 'I: x < 2' }, { value: 2, label: 'II: x ≥ 2' }]
  - id: rel
    label: Znak
    type: choice
    value: '<='
    options: [{ value: '<=', label: '≤' }, { value: '<', label: '<' }, { value: '>=', label: '≥' }, { value: '>', label: '>' }]
  - { id: c, label: 'Wyraz wolny prawej strony', type: slider, min: -4, max: 6, step: 0.5, value: 1 }
steps:
  - title: Dwie strony, dwa wykresy
    text: 'Lewa strona $|2x - 4|$ to wykres w kształcie litery V z ostrzem w $x = 2$. Prawa strona $x + 1$ to prosta. Nierówność $\le$ pyta, gdzie V leży **na prostej albo pod nią** – na osi $x$ widać już cały zbiór $[1; 5]$.'
    state: { strefa: 0, rel: '<=', c: 1 }
  - title: 'Strefa I: x < 2'
    text: 'Na lewo od $2$ wyrażenie $2x - 4$ jest ujemne, więc V to tutaj prosta $-2x + 4$. Fioletowa przerywana linia to ta sama prosta przedłużona przez cały rysunek. Nierówność $-2x + 4 \le x + 1$ daje $x \ge 1$ – fioletowa półprosta pod tabelką.'
    state: { strefa: 1, rel: '<=', c: 1 }
  - title: Dlaczego część wspólna?
    text: 'Na prawo od $2$ fioletowa linia nie jest już wykresem – tam V idzie w górę. Wzór $-2x + 4$ mówi prawdę tylko w strefie I, więc z półprostej $x \ge 1$ zostaje kawałek $[1; 2)$.'
    state: { strefa: 1, rel: '<=', c: 1 }
  - title: 'Strefa II: x ≥ 2'
    text: 'Tu $2x - 4 \ge 0$, więc V to prosta $2x - 4$. Nierówność $2x - 4 \le x + 1$ daje $x \le 5$, a część wspólna ze strefą $[2; +\infty)$ to $[2; 5]$.'
    state: { strefa: 2, rel: '<=', c: 1 }
  - title: Suma stref
    text: 'Wyniki obu stref sumujemy: $[1; 2) \cup [2; 5]$. Punkt $2$ należy do drugiego kawałka, więc nie ma dziury – wychodzi jeden przedział $[1; 5]$.'
    state: { strefa: 0, rel: '<=', c: 1 }
  - title: Twoja kolej
    text: 'Jak zmieni się wynik dla nierówności $|2x - 4| \ge x + 1$? Zapisz wynik w strefie I i w strefie II, a potem ich sumę. Dopiero wtedy wybierz znak $\ge$ i sprawdź się przyciskami „Strefa”.'
    state: { strefa: 0, rel: '<=', c: 1 }
parts:
  - id: wykres
    name: Lewa strona
    text: 'Wykres $y = |2x - 4|$ – litera V z ostrzem w miejscu zerowym wyrażenia spod modułu.'
  - id: prosta
    name: Prawa strona
    text: 'Prosta $y = x + 1$. Rozwiązania to te $x$, dla których V leży na prostej albo pod nią.'
  - id: strefy
    name: Strefy i znaki
    text: 'Miejsce zerowe $2$ dzieli oś na strefy I i II. Pod wykresem znak wyrażenia $2x - 4$ w każdej strefie.'
  - id: przedluzenie
    name: Wzór strefy przedłużony
    text: 'Prosta, którą V jest w wybranej strefie, narysowana na całej osi. Poza strefą to już nie jest wykres lewej strony.'
  - id: czesc-wspolna
    name: Wzór i część wspólna
    text: 'Fioletowa półprosta – rozwiązanie samego wzoru na całej osi. Na osi $x$ zostaje tylko jej część leżąca w strefie.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Dla jednej strefy – część wspólna ze strefą, dla obu – suma wyników stref.'
```

```derivation
title: 'Przykład 1: Jeden moduł i niewiadoma x po obu stronach'
intro: 'Rozwiązujemy nierówność $\lvert 2x - 4 \rvert \le x + 1$. Wyrażenie pod modułem $2x - 4$ zeruje się dla $2x - 4 = 0$, czyli dla $x = 2$. Liczba $2$ dzieli oś $\mathbb{R}$ na dwie strefy: I: $(-\infty;\; 2)$ oraz II: $[2;\; +\infty)$.'
task: '\lvert 2x - 4 \rvert \le x + 1'
idea: 'Rozpatrujemy osobno przedział I, w którym wyrażenie $2x - 4$ jest ujemne, oraz przedział II, w którym wyrażenie $2x - 4$ jest nieujemne. W każdym przedziale bierzemy część wspólną wyniku z przedziałem, a na końcu sumujemy oba zbiory.'
parts:
  - label: 'Strefa I: $x \in (-\infty;\; 2)$'
    task: '-(2x - 4) \le x + 1'
    idea: 'Sprawdzamy znak liczbą próbną $x = 0 \in (-\infty;\; 2)$: wyrażenie $2 \cdot 0 - 4 = -4$ jest ujemne, więc w całej strefie I zachodzi $\lvert 2x - 4 \rvert = -(2x - 4)$.'
    steps:
      - eq: '-(2x - 4) \le x + 1'
        op: 'Opuszczamy nawias po lewej stronie'
        why: 'Minus przed nawiasem $(2x - 4)$ zmienia znak obu wyrazów w środku: $-(2x) = -2x$ oraz $-(-4) = +4$.'
      - eq: '-2x + 4 \le x + 1'
        op: 'Odejmujemy $x$ od obu stron nierówności'
        why: 'Przenosimy wyrazy z niewiadomą $x$ na lewą stronę; odejmowanie tego samego wyrażenia od obu stron nie zmienia zwrotu nierówności.'
      - eq: '-3x + 4 \le 1'
        op: 'Odejmujemy $4$ od obu stron nierówności'
        why: 'Zostawiamy sam wyraz $-3x$ po lewej stronie.'
      - eq: '-3x \le -3'
        op: 'Dzielimy obie strony przez $-3$ i **odwracamy znak nierówności**'
        why: 'Dzielenie przez liczbę ujemną $-3 < 0$ odwraca kolejność liczb na osi, więc znak $\le$ zmienia się w $\ge$.'
      - eq: 'x \ge 1'
        op: 'Wyznaczamy część wspólną wyniku $[1;\; +\infty)$ ze strefą I: $(-\infty;\; 2)$'
        why: 'Postać $-(2x - 4) \le x + 1$ obowiązywała wyłącznie dla $x < 2$. Liczby spełniające jednocześnie $x \ge 1$ oraz $x < 2$ tworzą przedział $[1;\; 2)$.'
    final: 'S_{\text{I}} = [1;\; +\infty) \cap (-\infty;\; 2) = [1;\; 2)'
  - label: 'Strefa II: $x \in [2;\; +\infty)$'
    task: '2x - 4 \le x + 1'
    idea: 'Sprawdzamy znak liczbą próbną $x = 3 \in [2;\; +\infty)$: wyrażenie $2 \cdot 3 - 4 = 2$ jest dodatnie (a na lewym krańcu $x = 2$ wynosi $0$), więc w całej strefie II jest nieujemne i zachodzi $\lvert 2x - 4 \rvert = 2x - 4$.'
    steps:
      - eq: '2x - 4 \le x + 1'
        op: 'Odejmujemy $x$ od obu stron nierówności'
      - eq: 'x - 4 \le 1'
        op: 'Dodajemy $4$ do obu stron nierówności'
      - eq: 'x \le 5'
        op: 'Wyznaczamy część wspólną wyniku $(-\infty;\; 5]$ ze strefą II: $[2;\; +\infty)$'
        why: 'Zostawiamy wyłącznie te liczby nie większe od $5$, które jednocześnie należą do rozważanej strefy $x \ge 2$.'
    final: 'S_{\text{II}} = (-\infty;\; 5] \cap [2;\; +\infty) = [2;\; 5]'
result: 'Łączymy rozwiązania z obu stref sumą zbiorów: $S = S_{\text{I}} \cup S_{\text{II}} = [1;\; 2) \cup [2;\; 5]$. Ponieważ liczba $2$ jest prawym otwartym końcem przedziału $[1;\; 2)$ i jednocześnie lewym domkniętym końcem przedziału $[2;\; 5]$, przedziały sklejają się bez dziury w jeden przedział: $x \in [1;\; 5]$.'
```

## Dwa moduły, wykres łamanej i pułapka półek stałych

Gdy w nierówności pojawiają się **dwie wartości bezwzględne** o różnych miejscach zerowych, wykres lewej strony tworzy **łamaną** złożoną z trzech prostych kawałków – po jednym w każdej strefie. Tam, gdzie współczynniki przy $x$ z obu modułów redukują się do zera, kawałek łamanej jest zupełnie poziomy i tworzy „półkę”.

Przejdź przez kroki poniższej sceny interaktywnej, żeby zobaczyć geometrycznie, co oznaczają trzy strefy, poziome półki oraz nierówność $\lvert 2x - 4 \rvert - \lvert x + 1 \rvert \le 3$.

```scene
model: matematyka/dwa-moduly-lamana
title: Różnica modułów – trzy strefy i półki
caption: 'Łamana to lewa strona, zielona prosta – prawa (przesuwasz ją za kółko albo suwakiem $c$). Przyciskami „Strefa” oglądasz strefy po kolei: fioletowa przerywana prosta to wzór strefy przedłużony poza nią, fioletowa półprosta pod tabelką znaków – rozwiązanie samego wzoru, na osi $x$ – część wspólna ze strefą (kółko pełne – kraniec należy, puste – nie należy).'
height: 500
params: { typ: roznica, a: 2, k1: 2, b: -1, k2: 1, c: 3, rel: '<=', od: -3, do: 10, strefa: 0 }
controls:
  - id: strefa
    label: Strefa
    type: choice
    value: 0
    options: [{ value: 0, label: 'wszystkie (suma)' }, { value: 1, label: I }, { value: 2, label: II }, { value: 3, label: III }]
  - id: rel
    label: Znak
    type: choice
    value: '<='
    options: [{ value: '=', label: '=' }, { value: '<=', label: '≤' }, { value: '>=', label: '≥' }, { value: '<', label: '<' }, { value: '>', label: '>' }]
  - { id: c, label: Prawa strona c, type: slider, min: -8, max: 10, step: 1, value: 3 }
steps:
  - title: Trzy strefy, trzy wzory
    text: 'Miejsca zerowe $-1$ i $2$ dzielą oś na trzy strefy. W każdej moduły znikają i łamana $|2x - 4| - |x + 1|$ jest zwykłą prostą: $-x + 5$, $-3x + 3$ albo $x - 5$. Nierówność $\le 3$ pyta, gdzie łamana leży **na prostej $y = 3$ albo pod nią**.'
    state: { typ: roznica, a: 2, k1: 2, b: -1, k2: 1, rel: '<=', c: 3, od: -3, do: 10, strefa: 0 }
  - title: 'Strefa I: pusto'
    text: 'Wzór $-x + 5 \le 3$ daje $x \ge 2$. Fioletowa przerywana prosta schodzi do $y = 3$ dopiero w $x = 2$ – daleko poza strefą I. Część wspólna półprostej $[2; +\infty)$ ze strefą $(-\infty; -1)$ jest pusta.'
    state: { typ: roznica, a: 2, k1: 2, b: -1, k2: 1, rel: '<=', c: 3, od: -3, do: 10, strefa: 1 }
  - title: 'Strefa II'
    text: 'Wzór $-3x + 3 \le 3$ daje $x \ge 0$. Ze strefy $[-1; 2)$ zostaje $[0; 2)$ – tam łamana rzeczywiście leży pod prostą.'
    state: { typ: roznica, a: 2, k1: 2, b: -1, k2: 1, rel: '<=', c: 3, od: -3, do: 10, strefa: 2 }
  - title: 'Strefa III'
    text: 'Wzór $x - 5 \le 3$ daje $x \le 8$. Część wspólna z $[2; +\infty)$ to $[2; 8]$.'
    state: { typ: roznica, a: 2, k1: 2, b: -1, k2: 1, rel: '<=', c: 3, od: -3, do: 10, strefa: 3 }
  - title: 'Suma: [0; 8]'
    text: 'Wyniki stref sumujemy: $\emptyset \cup [0; 2) \cup [2; 8]$. Punkt $2$ należy do drugiego kawałka, więc całość skleja się w jeden przedział $[0; 8]$.'
    state: { typ: roznica, a: 2, k1: 2, b: -1, k2: 1, rel: '<=', c: 3, od: -3, do: 10, strefa: 0 }
  - title: 'Gdy znika x: płaskie dno'
    text: 'W $|x + 1| + |x - 3| \ge 4$ wzór strefy II to stała $4$ – łamana ma tu płaskie dno. Zostaje $4 \ge 4$, prawda dla każdego $x$, ale tylko w tej strefie: wynik strefy to $[-1; 3)$, a nie $\mathbb{R}$.'
    state: { typ: suma, a: -1, b: 3, k1: 1, k2: 1, rel: '>=', c: 4, od: -4, do: 7, strefa: 2 }
  - title: Twoja kolej
    text: 'Łamana $|x + 2| - |x - 4|$ z zadania 2 ma dwie półki: na wysokości $-6$ i $6$. Najpierw rozwiąż zadanie 2 na kartce, potem wybierz znak $<$ i ustaw $c = 2$ – zbiór na osi pokaże, czy wynik się zgadza.'
    state: { typ: roznica, a: -2, b: 4, k1: 1, k2: 1, rel: '=', c: 4, od: -6, do: 8, strefa: 0 }
parts:
  - id: wykres
    name: Łamana – lewa strona
    text: 'Różnica (albo suma) dwóch modułów. Załamuje się tylko w miejscach zerowych wyrażeń spod modułów.'
  - id: prosta
    name: Prosta y = c
    text: 'Prawa strona. Rozwiązania równania to punkty wspólne, nierówności – kawałki łamanej nad prostą albo pod nią.'
  - id: strefy
    name: Strefy i znaki
    text: 'Przedziały między miejscami zerowymi i znak każdego wyrażenia spod modułu.'
  - id: wzory
    name: Wzory w strefach
    text: 'Funkcja liniowa w każdej strefie – po zdjęciu modułów z właściwymi znakami.'
  - id: przedluzenie
    name: Wzór strefy przedłużony
    text: 'Prosta, którą łamana jest w wybranej strefie, narysowana na całej osi. Poza strefą to już nie jest wykres.'
  - id: czesc-wspolna
    name: Wzór i część wspólna
    text: 'Fioletowa półprosta – rozwiązanie samego wzoru. Na osi $x$ zostaje tylko jej część leżąca w strefie.'
  - id: dno
    name: Odcinki stałe
    text: 'Strefa, w której wzór nie zawiera $x$. Tam prosta albo leży na łamanej na całej długości, albo jej nie dotyka.'
  - id: rozwiazanie
    name: Zbiór rozwiązań
    text: 'Dla jednej strefy – część wspólna ze strefą, dla wszystkich – suma wyników stref.'
```

Zanim rozwiążemy algebraicznie oba kluczowe przykłady z dwoma modułami, zatrzymaj się na chwilę przy dwóch miejscach, w których uczniowie najczęściej tracą punkty na końcu zadania: przy odróżnianiu części wspólnej ($\cap$) od sumy ($\cup$) oraz przy interpretacji nierówności bez niewiadomej $x$ (np. $4 \ge 4$ lub $6 \le 6$).

```recap
title: Zanim złożysz wynik – część wspólna, suma i nierówność tożsamościowa
prompt: Otwórz te dwie karty, jeśli chcesz mieć pewność, jak łączyć przedziały ze stref i jak reagować, gdy w strefie zniknie niewiadoma x.
tabs:
  - label: Część wspólna (∩) kontra suma (∪)
    text: '**Wewnątrz pojedynczej strefy** ZAWSZE bierzesz **część wspólną ($\cap$)** wyniku z tą strefą, bo szukasz liczb spełniających jednocześnie założenie strefy i rozwiązywaną nierówność. **Na samym końcu** ZAWSZE bierzesz **sumę ($\cup$)** wyników ze wszystkich stref, bo każda strefa dokłada swoją część rozwiązań. Przy sklejaniu przedziałów sprawdź punkt styku: $[0;\; 2) \cup [2;\; 8] = [0;\; 8]$, bo $2$ należy do drugiego przedziału; natomiast $[0;\; 2) \cup (2;\; 8]$ zostawiasz rozdzielone, bo liczba $2$ nie należy do żadnego z nich.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/dzialania-na-przedzialach
    linkLabel: Przypomnij działania na przedziałach
  - label: 'Gdy w strefie znika x: 4 ≥ 4 albo 6 ≤ 2'
    text: 'Jeśli w strefie $P$ po redukcji wyrazów podobnych znika niewiadoma $x$ i zostaje **nierówność prawdziwa** (np. $6 \le 6$ albo $4 \ge 4$), to rozwiązaniem nierówności bez modułów jest $\mathbb{R}$, a po wzięciu części wspólnej ze strefą $P$ dostajesz **całą strefę $P$** ($\mathbb{R} \cap P = P$) – a **NIE** całe $\mathbb{R}$! Jeśli zostaje **nierówność fałszywa** (np. $6 \le 2$), to w tej strefie nie ma rozwiązań: $\emptyset \cap P = \emptyset$.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/rownania-sprzeczne-i-tozsamosciowe
    linkLabel: Przypomnij nierówności tożsamościowe i sprzeczne
```

Rozwiążmy teraz krok po kroku nierówność z interaktywnej sceny: $\lvert 2x - 4 \rvert - \lvert x + 1 \rvert \le 3$.
Najpierw wyznaczamy miejsca zerowe obu wyrażeń spod modułów:
- $2x - 4 = 0 \implies 2x = 4 \implies x = 2$,
- $x + 1 = 0 \implies x = -1$.

Układamy miejsca zerowe rosnąco ($-1 < 2$) i budujemy czytelną **tabelę znaków** dla trzech stref:

| strefa | liczba próbna | znak $2x - 4$ | postać $\lvert 2x - 4 \rvert$ | znak $x + 1$ | postać $\lvert x + 1 \rvert$ |
|---|---|---|---|---|---|
| I: $x \in (-\infty;\; -1)$ | $x = -2$ | $2(-2) - 4 = -8 < 0$ | $-(2x - 4)$ | $-2 + 1 = -1 < 0$ | $-(x + 1)$ |
| II: $x \in [-1;\; 2)$ | $x = 0$ | $2(0) - 4 = -4 < 0$ | $-(2x - 4)$ | $0 + 1 = 1 \ge 0$ | $(x + 1)$ |
| III: $x \in [2;\; +\infty)$ | $x = 3$ | $2(3) - 4 = 2 \ge 0$ | $(2x - 4)$ | $3 + 1 = 4 \ge 0$ | $(x + 1)$ |

Z tak przygotowaną tabelą rozwiązanie w trzech strefach jest całkowicie przejrzyste.

```derivation
title: 'Przykład 2: Różnica dwóch modułów (porównaj ze sceną)'
intro: 'Rozwiązujemy nierówność $\lvert 2x - 4 \rvert - \lvert x + 1 \rvert \le 3$ w trzech strefach wyznaczonych przez miejsca zerowe $-1$ oraz $2$. Zwróć szczególną uwagę na znak minus stojący pomiędzy modułami!'
task: '\lvert 2x - 4 \rvert - \lvert x + 1 \rvert \le 3'
idea: 'W każdej strefie zastępujemy oba moduły wyrażeniami z tabeli znaków wpisanymi w nawiasy, upraszczamy nierówność liniową i wyznaczamy część wspólną z daną strefą.'
parts:
  - label: 'Strefa I: $x \in (-\infty;\; -1)$'
    task: '-(2x - 4) - \bigl(-(x + 1)\bigr) \le 3'
    idea: 'Oba wyrażenia pod modułami są tu ujemne, więc przed drugim nawiasem pojawia się podwójny minus: jeden z treści nierówności, drugi ze zdjęcia modułu.'
    steps:
      - eq: '-(2x - 4) - \bigl(-(x + 1)\bigr) \le 3'
        op: 'Zamieniamy podwójny minus przed drugim nawiasem na znak plus'
        why: 'Odjęcie wyrażenia przeciwnego $-(x + 1)$ jest równoważne dodaniu $(x + 1)$.'
      - eq: '-(2x - 4) + (x + 1) \le 3'
        op: 'Opuszczamy oba nawiasy'
        why: 'Minus przed pierwszym nawiasem daje $-2x + 4$, a plus przed drugim nawiasem zostawia $+x + 1$ bez zmian.'
      - eq: '-2x + 4 + x + 1 \le 3'
        op: 'Redukujemy wyrazy podobne: $-2x + x = -x$ oraz $4 + 1 = 5$'
      - eq: '-x + 5 \le 3'
        op: 'Odejmujemy $5$ od obu stron nierówności'
      - eq: '-x \le -2'
        op: 'Mnożymy (lub dzielimy) obie strony przez $-1$ i **odwracamy znak**'
        why: 'Mnożenie przez liczbę ujemną $-1 < 0$ odwraca zwrot nierówności z $\le$ na $\ge$.'
      - eq: 'x \ge 2'
        op: 'Bierzemy część wspólną wyniku $[2;\; +\infty)$ ze strefą I: $(-\infty;\; -1)$'
        why: 'Żadna liczba nie jest jednocześnie większa lub równa $2$ i mniejsza od $-1$, więc część wspólna jest zbiorem pustym.'
    final: 'S_{\text{I}} = [2;\; +\infty) \cap (-\infty;\; -1) = \emptyset'
  - label: 'Strefa II: $x \in [-1;\; 2)$'
    task: '-(2x - 4) - (x + 1) \le 3'
    idea: 'Wyrażenie $2x - 4$ jest ujemne (zdejmujemy z minusem), a wyrażenie $x + 1$ jest nieujemne (zdejmujemy bez zmiany znaku, zachowując minus z treści nierówności).'
    steps:
      - eq: '-(2x - 4) - (x + 1) \le 3'
        op: 'Opuszczamy oba nawiasy'
        why: 'Pierwszy minus daje $-2x + 4$, a drugi minus przed nawiasem $(x + 1)$ daje $-x - 1$.'
      - eq: '-2x + 4 - x - 1 \le 3'
        op: 'Redukujemy wyrazy podobne: $-2x - x = -3x$ oraz $4 - 1 = 3$'
      - eq: '-3x + 3 \le 3'
        op: 'Odejmujemy $3$ od obu stron nierówności'
      - eq: '-3x \le 0'
        op: 'Dzielimy obie strony przez $-3$ i **odwracamy znak nierówności**'
        why: 'Dzielnik $-3$ jest ujemny, więc $\le$ zmienia się w $\ge$, a iloraz $0 : (-3)$ wynosi $0$.'
      - eq: 'x \ge 0'
        op: 'Bierzemy część wspólną wyniku $[0;\; +\infty)$ ze strefą II: $[-1;\; 2)$'
        why: 'Spośród liczb z przedziału $[-1;\; 2)$ warunek $x \ge 0$ spełniają liczby od $0$ (włącznie) do $2$ (bez dwójki).'
    final: 'S_{\text{II}} = [0;\; +\infty) \cap [-1;\; 2) = [0;\; 2)'
  - label: 'Strefa III: $x \in [2;\; +\infty)$'
    task: '(2x - 4) - (x + 1) \le 3'
    idea: 'Oba wyrażenia pod modułami są nieujemne, więc oba moduły zdejmujemy bez zmiany znaków, pilnując minusa między nawiasami.'
    steps:
      - eq: '(2x - 4) - (x + 1) \le 3'
        op: 'Opuszczamy nawiasy'
        why: 'Minus stoi przed drugim nawiasem, więc $-(x + 1) = -x - 1$.'
      - eq: '2x - 4 - x - 1 \le 3'
        op: 'Redukujemy wyrazy podobne: $2x - x = x$ oraz $-4 - 1 = -5$'
      - eq: 'x - 5 \le 3'
        op: 'Dodajemy $5$ do obu stron nierówności'
      - eq: 'x \le 8'
        op: 'Bierzemy część wspólną wyniku $(-\infty;\; 8]$ ze strefą III: $[2;\; +\infty)$'
        why: 'Liczby spełniające jednocześnie $x \ge 2$ oraz $x \le 8$ tworzą przedział domknięty $[2;\; 8]$.'
    final: 'S_{\text{III}} = (-\infty;\; 8] \cap [2;\; +\infty) = [2;\; 8]'
result: 'Sumujemy wyniki ze wszystkich trzech stref: $S = \emptyset \cup [0;\; 2) \cup [2;\; 8]$. Przedziały $[0;\; 2)$ oraz $[2;\; 8]$ stykają się w punkcie $2$, który należy do drugiego z nich, więc sklejają się w jeden przedział domknięty: $x \in [0;\; 8]$. Dokładnie ten sam zbiór świeci na osi w interaktywnej scenie!'
```

Sprawdźmy teraz przypadek, w którym wewnątrz strefy niewiadoma $x$ znika i pojawia się nierówność tożsamościowa $4 \ge 4$. Zwróć uwagę na to, jak ostrożnie wyciągamy wniosek w strefie II!

```derivation
title: 'Przykład 3: Pułapka nierówności tożsamościowej w strefie środkowej'
intro: 'Rozwiązujemy nierówność $\lvert x + 1 \rvert + \lvert x - 3 \rvert \ge 4$. Miejsca zerowe to $-1$ (dla $x + 1$) oraz $3$ (dla $x - 3$). Dzielą one oś na strefy: I: $(-\infty;\; -1)$, II: $[-1;\; 3)$, III: $[3;\; +\infty)$.'
task: '\lvert x + 1 \rvert + \lvert x - 3 \rvert \ge 4'
idea: 'Rozwiązujemy nierówność w każdej z trzech stref. Zwracamy szczególną uwagę na strefę II, gdzie po redukcji niewiadomej $x$ otrzymamy prawdziwą nierówność liczbową $4 \ge 4$.'
parts:
  - label: 'Strefa I: $x \in (-\infty;\; -1)$'
    task: '-(x + 1) - (x - 3) \ge 4'
    idea: 'Dla $x < -1$ (np. $x = -2$) oba wyrażenia $x + 1$ oraz $x - 3$ są ujemne, więc oba moduły zdejmujemy z minusem.'
    steps:
      - eq: '-(x + 1) - (x - 3) \ge 4'
        op: 'Opuszczamy oba nawiasy ze zmianą znaków w środku'
        why: 'Minus przed pierwszym nawiasem daje $-(x + 1) = -x - 1$, a minus przed drugim nawiasem zmienia oba znaki: $-(x - 3) = -x + 3$.'
      - eq: '-x - 1 - x + 3 \ge 4'
        op: 'Łączymy wyrazy podobne: $-x - x = -2x$ oraz $-1 + 3 = 2$'
      - eq: '-2x + 2 \ge 4'
        op: 'Odejmujemy $2$ od obu stron nierówności'
      - eq: '-2x \ge 2'
        op: 'Dzielimy obie strony przez $-2$ i **odwracamy znak**'
        why: 'Dzielimy przez liczbę ujemną $-2 < 0$, więc znak $\ge$ zamienia się w $\le$.'
      - eq: 'x \le -1'
        op: 'Wyznaczamy część wspólną $(-\infty;\; -1]$ ze strefą I: $(-\infty;\; -1)$'
        why: 'Każda liczba mniejsza od $-1$ spełnia również warunek $x \le -1$, więc częścią wspólną jest cała strefa I.'
    final: 'S_{\text{I}} = (-\infty;\; -1] \cap (-\infty;\; -1) = (-\infty;\; -1)'
  - label: 'Strefa II: $x \in [-1;\; 3)$'
    task: '(x + 1) - (x - 3) \ge 4'
    idea: 'Dla $x \in [-1;\; 3)$ (np. $x = 0$) mamy $x + 1 \ge 0$ oraz $x - 3 < 0$, więc tylko drugi moduł zdejmujemy z minusem.'
    steps:
      - eq: '(x + 1) - (x - 3) \ge 4'
        op: 'Opuszczamy nawiasy: $-(x - 3) = -x + 3$'
      - eq: 'x + 1 - x + 3 \ge 4'
        op: 'Redukujemy wyrazy podobne – składniki $x$ i $-x$ znoszą się'
      - eq: '4 \ge 4'
        op: 'Interpretujemy nierówność tożsamościową **wyłącznie w strefie II**'
        why: 'Nierówność $4 \ge 4$ jest zawsze prawdziwa, więc spełnia ją każda liczba z **badanej strefy II**: $\mathbb{R} \cap [-1;\; 3) = [-1;\; 3)$. Z samego tego kroku NIE wolno jeszcze wnioskować, że rozwiązaniem całej nierówności jest $\mathbb{R}$ – musimy sprawdzić pozostałe strefy!'
    final: 'S_{\text{II}} = \mathbb{R} \cap [-1;\; 3) = [-1;\; 3)'
  - label: 'Strefa III: $x \in [3;\; +\infty)$'
    task: '(x + 1) + (x - 3) \ge 4'
    idea: 'Dla $x \ge 3$ (np. $x = 4$) oba wyrażenia są nieujemne, więc oba moduły zdejmujemy bez zmian.'
    steps:
      - eq: '(x + 1) + (x - 3) \ge 4'
        op: 'Opuszczamy oba nawiasy bez zmiany znaków'
      - eq: 'x + 1 + x - 3 \ge 4'
        op: 'Redukujemy wyrazy podobne: $x + x = 2x$ oraz $1 - 3 = -2$'
      - eq: '2x - 2 \ge 4'
        op: 'Dodajemy $2$ do obu stron'
      - eq: '2x \ge 6'
        op: 'Dzielimy obie strony przez dodatnią liczbę $2$ (zwrot zostaje)'
      - eq: 'x \ge 3'
        op: 'Wyznaczamy część wspólną $[3;\; +\infty)$ ze strefą III: $[3;\; +\infty)$'
        why: 'Oba zbiory są identyczne, więc częścią wspólną jest cała strefa III.'
    final: 'S_{\text{III}} = [3;\; +\infty) \cap [3;\; +\infty) = [3;\; +\infty)'
result: 'Dopiero po sprawdzeniu wszystkich trzech stref sumujemy wyniki: $S = (-\infty;\; -1) \cup [-1;\; 3) \cup [3;\; +\infty) = \mathbb{R}$. Ten wynik ma prostą interpretację geometryczną: odległość między punktami $-1$ i $3$ wynosi $4$, więc suma odległości dowolnego punktu $x$ od $-1$ i od $3$ nigdy nie może być mniejsza od $4$!'
```

## Spróbuj samodzielnie

Rozwiąż poniższe trzy zadania krok po kroku na kartce, zanim odsłonisz pełne rozwiązania. W drugim zadaniu sprawdź wynik dodatkowo na interaktywnej scenie z tej lekcji!

```reveal
title: 'Zadanie 1: Nierówność ostra z jednym modułem i niewiadomą po obu stronach'
prompt: 'Rozwiąż nierówność $\lvert 3x + 6 \rvert > x + 4$.'
hint: 'Wyznacz miejsce zerowe wyrażenia $3x + 6$, podziel oś na dwie strefy i pamiętaj o odwracaniu znaku przy dzieleniu przez liczbę ujemną w pierwszej strefie.'
task: '\lvert 3x + 6 \rvert > x + 4'
idea: 'Wyrażenie $3x + 6$ zeruje się dla $x = -2$, co daje dwie strefy: I: $(-\infty;\; -2)$ oraz II: $[-2;\; +\infty)$. W każdej strefie rozwiązujemy nierówność liniową i bierzemy część wspólną ze strefą.'
parts:
  - label: 'Strefa I: $x \in (-\infty;\; -2)$'
    task: '-(3x + 6) > x + 4'
    idea: 'Dla liczby próbnej $x = -3$ mamy $3(-3) + 6 = -3 < 0$, więc moduł zdejmujemy ze znakiem minus.'
    steps:
      - eq: '-(3x + 6) > x + 4'
        op: 'Opuszczamy nawias, zmieniając oba znaki w środku'
      - eq: '-3x - 6 > x + 4'
        op: 'Odejmujemy $x$ od obu stron nierówności'
      - eq: '-4x - 6 > 4'
        op: 'Dodajemy $6$ do obu stron nierówności'
      - eq: '-4x > 10'
        op: 'Dzielimy obie strony przez $-4$ i **odwracamy znak** z $>$ na $<$'
        why: 'Dzielenie przez liczbę ujemną $-4$ odwraca zwrot nierówności. Ułamek $-\frac{10}{4}$ skracamy przez $2$ do $-\frac{5}{2} = -2{,}5$.'
      - eq: 'x < -\frac{5}{2}'
        op: 'Bierzemy część wspólną $(-\infty;\; -2{,}5)$ ze strefą I: $(-\infty;\; -2)$'
        why: 'Ponieważ $-2{,}5 < -2$, każda liczba mniejsza od $-2{,}5$ jest automatycznie mniejsza od $-2$.'
    final: 'S_{\text{I}} = (-\infty;\; -2{,}5) \cap (-\infty;\; -2) = (-\infty;\; -2{,}5)'
  - label: 'Strefa II: $x \in [-2;\; +\infty)$'
    task: '3x + 6 > x + 4'
    idea: 'Dla liczby próbnej $x = 0$ mamy $3(0) + 6 = 6 \ge 0$, więc moduł zdejmujemy bez zmiany znaku.'
    steps:
      - eq: '3x + 6 > x + 4'
        op: 'Odejmujemy $x$ od obu stron nierówności'
      - eq: '2x + 6 > 4'
        op: 'Odejmujemy $6$ od obu stron nierówności'
      - eq: '2x > -2'
        op: 'Dzielimy obie strony przez dodatnią liczbę $2$ (znak zostaje)'
      - eq: 'x > -1'
        op: 'Bierzemy część wspólną $(-1;\; +\infty)$ ze strefą II: $[-2;\; +\infty)$'
        why: 'Ponieważ $-1 > -2$, każda liczba większa od $-1$ należy również do przedziału $[-2;\; +\infty)$.'
    final: 'S_{\text{II}} = (-1;\; +\infty) \cap [-2;\; +\infty) = (-1;\; +\infty)'
result: 'Sumujemy rozwiązania z obu stref: $x \in (-\infty;\; -2{,}5) \cup (-1;\; +\infty)$. Przedziały nie stykają się ze sobą, więc wynik pozostaje sumą dwóch rozłącznych przedziałów.'
```

```reveal
title: 'Zadanie 2: Nierówność ostra z półkami (tożsamość w jednej strefie i sprzeczność w innej)'
prompt: 'Rozwiąż nierówność $\lvert x + 2 \rvert - \lvert x - 4 \rvert < 2$. Po rozwiązaniu sprawdź wynik w interaktywnej scenie z różnicą modułów: przejdź do ostatniego kroku przewodnika („Twoja kolej”, łamana $\lvert x + 2 \rvert - \lvert x - 4 \rvert$), a następnie wybierz znak $<$ oraz ustaw $c = 2$.'
hint: 'Miejsca zerowe to $-2$ i $4$. W pierwszej strefie niewiadoma $x$ zniknie i wyjdzie prawdziwa nierówność (co daje całą pierwszą strefę), a w trzeciej strefie wyjdzie sprzeczność (zbiór pusty).'
task: '\lvert x + 2 \rvert - \lvert x - 4 \rvert < 2'
idea: 'Miejsca zerowe $-2$ oraz $4$ dzielą oś na strefy I: $(-\infty;\; -2)$, II: $[-2;\; 4)$ oraz III: $[4;\; +\infty)$. Zdejmujemy oba moduły w nawiasach, uważając na podwójny minus w strefach I i II.'
parts:
  - label: 'Strefa I: $x \in (-\infty;\; -2)$'
    task: '-(x + 2) - \bigl(-(x - 4)\bigr) < 2'
    idea: 'Dla $x = -3$ mamy $x + 2 = -1 < 0$ oraz $x - 4 = -7 < 0$, więc oba moduły zdejmujemy z minusem.'
    steps:
      - eq: '-(x + 2) - \bigl(-(x - 4)\bigr) < 2'
        op: 'Zamieniamy podwójny minus na plus i opuszczamy nawiasy'
        why: 'Wyrażenie $-(x + 2)$ daje $-x - 2$, natomiast $-\bigl(-(x - 4)\bigr) = +(x - 4) = x - 4$.'
      - eq: '-x - 2 + x - 4 < 2'
        op: 'Redukujemy wyrazy podobne: $-x + x = 0$ oraz $-2 - 4 = -6$'
      - eq: '-6 < 2'
        op: 'Nierówność jest prawdziwa dla każdego $x$ z **tej strefy**'
        why: 'Bierzemy część wspólną $\mathbb{R} \cap (-\infty;\; -2) = (-\infty;\; -2)$. Ten wynik dotyczy wyłącznie strefy I – z tej jednej strefy nie wolno wnioskować, że rozwiązaniem całej nierówności jest $\mathbb{R}$!'
    final: 'S_{\text{I}} = (-\infty;\; -2)'
  - label: 'Strefa II: $x \in [-2;\; 4)$'
    task: '(x + 2) - \bigl(-(x - 4)\bigr) < 2'
    idea: 'Dla $x = 0$ mamy $x + 2 = 2 \ge 0$ oraz $x - 4 = -4 < 0$, więc pierwszy moduł zdejmujemy z plusem, a drugi z minusem.'
    steps:
      - eq: '(x + 2) - \bigl(-(x - 4)\bigr) < 2'
        op: 'Zamieniamy podwójny minus na plus i opuszczamy nawiasy'
        why: 'Podwójny minus $-\bigl(-(x - 4)\bigr)$ zamienia się w $+(x - 4) = x - 4$.'
      - eq: 'x + 2 + x - 4 < 2'
        op: 'Redukujemy wyrazy podobne: $x + x = 2x$ oraz $2 - 4 = -2$'
      - eq: '2x - 2 < 2'
        op: 'Dodajemy $2$ do obu stron'
      - eq: '2x < 4'
        op: 'Dzielimy obie strony przez dodatnią liczbę $2$'
      - eq: 'x < 2'
        op: 'Wyznaczamy część wspólną $(-\infty;\; 2)$ ze strefą II: $[-2;\; 4)$'
        why: 'Liczby mniejsze od $2$, które jednocześnie należą do $[-2;\; 4)$, tworzą przedział $[-2;\; 2)$.'
    final: 'S_{\text{II}} = (-\infty;\; 2) \cap [-2;\; 4) = [-2;\; 2)'
  - label: 'Strefa III: $x \in [4;\; +\infty)$'
    task: '(x + 2) - (x - 4) < 2'
    idea: 'Dla $x = 5$ oba wyrażenia są nieujemne, więc zdejmujemy oba moduły bez zmiany znaku.'
    steps:
      - eq: '(x + 2) - (x - 4) < 2'
        op: 'Opuszczamy nawiasy: $-(x - 4) = -x + 4$'
      - eq: 'x + 2 - x + 4 < 2'
        op: 'Redukujemy wyrazy podobne: $x - x = 0$ oraz $2 + 4 = 6$'
      - eq: '6 < 2'
        op: 'Otrzymaliśmy sprzeczność – w strefie III nie ma rozwiązań'
        why: 'Liczba $6$ nie jest mniejsza od $2$, więc dla żadnego $x \ge 4$ nierówność nie zachodzi.'
    final: 'S_{\text{III}} = \emptyset'
result: 'Sumujemy wyniki z trzech stref: $S = (-\infty;\; -2) \cup [-2;\; 2) \cup \emptyset$. Punkt styku $-2$ należy do drugiego kawałka, więc przedziały sklejają się w jeden zbiór: $x \in (-\infty;\; 2)$.'
```

```reveal
title: 'Zadanie 3: Suma dwóch modułów o różnych współczynnikach'
prompt: 'Rozwiąż nierówność $\lvert x + 1 \rvert + \lvert 2x - 6 \rvert \le 10$.'
hint: 'Wyznacz miejsca zerowe ($x = -1$ oraz $x = 3$) i zapisz tabelkę znaków dla stref $(-\infty;\; -1)$, $[-1;\; 3)$ oraz $[3;\; +\infty)$. Na końcu sprawdź, czy wszystkie trzy kawałki sklejają się w jeden przedział.'
task: '\lvert x + 1 \rvert + \lvert 2x - 6 \rvert \le 10'
idea: 'Miejsca zerowe $-1$ i $3$ dzielą oś na trzy strefy. W każdej zdejmujemy moduły w nawiasach, rozwiązujemy nierówność liniową, wyznaczamy część wspólną ze strefą i na końcu sumujemy otrzymane przedziały.'
parts:
  - label: 'Strefa I: $x \in (-\infty;\; -1)$'
    task: '-(x + 1) - (2x - 6) \le 10'
    idea: 'Dla $x = -2$ mamy $x + 1 = -1 < 0$ oraz $2x - 6 = -10 < 0$, więc oba moduły zdejmujemy z minusem.'
    steps:
      - eq: '-(x + 1) - (2x - 6) \le 10'
        op: 'Opuszczamy oba nawiasy ze zmianą znaków'
      - eq: '-x - 1 - 2x + 6 \le 10'
        op: 'Łączymy wyrazy podobne: $-x - 2x = -3x$ oraz $-1 + 6 = 5$'
      - eq: '-3x + 5 \le 10'
        op: 'Odejmujemy $5$ od obu stron nierówności'
      - eq: '-3x \le 5'
        op: 'Dzielimy obie strony przez $-3$ i **odwracamy znak**'
        why: 'Dzielenie przez liczbę ujemną $-3$ zmienia $\le$ na $\ge$.'
      - eq: 'x \ge -\frac{5}{3}'
        op: 'Bierzemy część wspólną $\left[-\frac{5}{3};\; +\infty\right)$ ze strefą I: $(-\infty;\; -1)$'
        why: 'Ponieważ $-\frac{5}{3} = -1\frac{2}{3} < -1$, częścią wspólną jest przedział $\left[-\frac{5}{3};\; -1\right)$.'
    final: 'S_{\text{I}} = \left[-\frac{5}{3};\; -1\right)'
  - label: 'Strefa II: $x \in [-1;\; 3)$'
    task: '(x + 1) - (2x - 6) \le 10'
    idea: 'Dla $x = 0$ mamy $x + 1 = 1 \ge 0$ oraz $2x - 6 = -6 < 0$: pierwszy moduł bez zmian, drugi z minusem.'
    steps:
      - eq: '(x + 1) - (2x - 6) \le 10'
        op: 'Opuszczamy nawiasy: $-(2x - 6) = -2x + 6$'
      - eq: 'x + 1 - 2x + 6 \le 10'
        op: 'Łączymy wyrazy podobne: $x - 2x = -x$ oraz $1 + 6 = 7$'
      - eq: '-x + 7 \le 10'
        op: 'Odejmujemy $7$ od obu stron'
      - eq: '-x \le 3'
        op: 'Mnożymy obie strony przez $-1$ i **odwracamy znak**'
        why: 'Mnożenie przez liczbę ujemną $-1$ odwraca zwrot nierówności z $\le$ na $\ge$.'
      - eq: 'x \ge -3'
        op: 'Bierzemy część wspólną $[-3;\; +\infty)$ ze strefą II: $[-1;\; 3)$'
        why: 'Każda liczba ze strefy $[-1;\; 3)$ jest większa lub równa $-3$, więc cała strefa II trafia do rozwiązania.'
    final: 'S_{\text{II}} = [-3;\; +\infty) \cap [-1;\; 3) = [-1;\; 3)'
  - label: 'Strefa III: $x \in [3;\; +\infty)$'
    task: '(x + 1) + (2x - 6) \le 10'
    idea: 'Dla $x = 4$ oba wyrażenia są dodatnie, więc zdejmujemy moduły bez zmiany znaków.'
    steps:
      - eq: '(x + 1) + (2x - 6) \le 10'
        op: 'Opuszczamy oba nawiasy bez zmiany znaków'
      - eq: 'x + 1 + 2x - 6 \le 10'
        op: 'Łączymy wyrazy podobne: $x + 2x = 3x$ oraz $1 - 6 = -5$'
      - eq: '3x - 5 \le 10'
        op: 'Dodajemy $5$ do obu stron'
      - eq: '3x \le 15'
        op: 'Dzielimy obie strony przez dodatnią liczbę $3$ (znak zostaje)'
      - eq: 'x \le 5'
        op: 'Bierzemy część wspólną $(-\infty;\; 5]$ ze strefą III: $[3;\; +\infty)$'
        why: 'Liczby z przedziału $[3;\; +\infty)$, które jednocześnie spełniają $x \le 5$, tworzą przedział domknięty $[3;\; 5]$.'
    final: 'S_{\text{III}} = (-\infty;\; 5] \cap [3;\; +\infty) = [3;\; 5]'
result: 'Sumujemy trzy kawałki: $\left[-\frac{5}{3};\; -1\right) \cup [-1;\; 3) \cup [3;\; 5]$. Ponieważ punkty styku $-1$ oraz $3$ należą do kolejnych przedziałów po prawej stronie, wszystkie trzy kawałki sklejają się w jeden przedział domknięty: $x \in \left[-\frac{5}{3};\; 5\right]$.'
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Na jakie trzy strefy dzielimy oś liczbową, aby rozwiązać nierówność $\lvert 2x + 6 \rvert - \lvert x - 5 \rvert \le 4$ metodą przedziałów?'
    options:
      - text: '$(-\infty;\; -6)$, $[-6;\; 5)$ oraz $[5;\; +\infty)$'
        feedback: 'Wyrażenie $2x + 6$ zeruje się dla $2x = -6$, czyli $x = -3$, a nie dla $x = -6$.'
      - text: '$(-\infty;\; -5)$, $[-5;\; 3)$ oraz $[3;\; +\infty)$'
        feedback: 'Pomylono znaki obu miejsc zerowych: z $2x + 6 = 0$ dostajesz $x = -3$, a z $x - 5 = 0$ dostajesz $x = 5$.'
      - text: '$(-\infty;\; -3)$, $[-3;\; 5)$ oraz $[5;\; +\infty)$'
        correct: true
      - text: '$(-\infty;\; 3)$, $[3;\; 5)$ oraz $[5;\; +\infty)$'
        feedback: 'Dla $x = 3$ mamy $2 \cdot 3 + 6 = 12 \neq 0$. Miejscem zerowym wyrażenia $2x + 6$ jest liczba ujemna $-3$.'
    explanation: |
      Przyrównujemy oba wyrażenia pod modułami do zera: $2x + 6 = 0$ daje $x = -3$, a $x - 5 = 0$ daje $x = 5$. Ustawiamy punkty rosnąco ($-3 < 5$) i otrzymujemy strefy $(-\infty;\; -3)$, $[-3;\; 5)$ oraz $[5;\; +\infty)$.
  - question: 'Jaką postać bez wartości bezwzględnych ma wyrażenie $\lvert 2x - 4 \rvert - \lvert x + 1 \rvert$ w strefie $x \in (-\infty;\; -1)$?'
    options:
      - text: '$-x + 5$'
        correct: true
      - text: '$-3x + 3$'
        feedback: 'Wyrażenie $-3x + 3$ powstaje w strefie środkowej $[-1;\; 2)$, w której $x + 1 \ge 0$. Dla $x < -1$ wyrażenie $x + 1$ jest ujemne, więc przed drugim nawiasem pojawia się podwójny minus!'
      - text: '$-x + 3$'
        feedback: 'Sprawdź wyraz wolny: $-(2x - 4) + (x + 1) = -2x + 4 + x + 1 = -x + 5$, a nie $-x + 3$.'
      - text: '$x - 5$'
        feedback: 'Sprawdź dla liczby próbnej $x = -2$: $\lvert 2(-2) - 4 \rvert - \lvert -2 + 1 \rvert = 8 - 1 = 7$. Wzór $-x + 5$ daje $-(-2) + 5 = 7$, natomiast $x - 5$ daje $-7$.'
    explanation: |
      Dla $x < -1$ oba wyrażenia pod modułami są ujemne, więc każde z nich opuszczamy z minusem w nawiasie:

      $$
      \begin{aligned}
      -(2x - 4) - \bigl(-(x + 1)\bigr) &= -(2x - 4) + (x + 1) \\
      &= -2x + 4 + x + 1 = -x + 5
      \end{aligned}
      $$
  - question: 'Podczas rozwiązywania nierówności z modułami w strefie $x \in [-1;\; 3)$ niewiadoma $x$ zniknęła i pozostała nierówność $4 \le 6$. Jaki jest poprawny wniosek dla tej strefy?'
    options:
      - text: 'Rozwiązaniem całej wyjściowej nierówności jest zbiór wszystkich liczb rzeczywistych $\mathbb{R}$.'
        feedback: 'Zapis bez modułów obowiązywał wyłącznie przy założeniu $x \in [-1;\; 3)$. Poza tą strefą znaki pod modułami są inne, więc o reszcie osi nic jeszcze nie wiemy.'
      - text: 'W tej strefie nie ma rozwiązań, ponieważ zniknęła niewiadoma $x$.'
        feedback: 'Brak rozwiązań daje sprzeczność (np. $7 \le 6$), a nie nierówność prawdziwa $4 \le 6$.'
      - text: 'Rozwiązaniem w tej strefie jest wyłącznie liczba $x = 4$.'
        feedback: 'Liczba $4$ jest stałą wartością lewej strony w całej strefie, a nie wartością niewiadomej $x$.'
      - text: 'Rozwiązaniem w tej strefie jest cała badana strefa, czyli przedział $[-1;\; 3)$.'
        correct: true
    explanation: 'Prawdziwa nierówność $4 \le 6$ oznacza, że warunek spełnia każda liczba rzeczywista, ale w tej strefie wolno nam wybierać wyłącznie liczby z założenia $x \in [-1;\; 3)$. Część wspólna $\mathbb{R} \cap [-1;\; 3)$ wynosi dokładnie $[-1;\; 3)$.'
  - question: 'W strefie I: $x \in (-\infty;\; 2)$ po rozwiązaniu nierówności liniowej otrzymujesz warunek $x \ge -1$. Jaki zbiór jest rozwiązaniem cząstkowym $S_{\text{I}}$ w tej strefie?'
    options:
      - text: '$(-\infty;\; +\infty)$'
        feedback: 'To byłaby **suma** przedziałów $[-1;\; +\infty) \cup (-\infty;\; 2)$. Wewnątrz strefy zawsze bierzemy **część wspólną** ($\cap$), a nie sumę!'
      - text: '$[-1;\; 2)$'
        correct: true
      - text: '$[-1;\; 2]$'
        feedback: 'Sprawdź prawy kraniec: strefa I to przedział $(-\infty;\; 2)$ otwarty w dwójce, więc liczba $2$ nie należy do strefy I.'
      - text: '$(-1;\; 2)$'
        feedback: 'Warunek $x \ge -1$ obejmuje również liczbę $-1$, dlatego lewy kraniec przedziału jest domknięty.'
    explanation: |
      Wewnątrz strefy wyznaczamy część wspólną wyniku $[-1;\; +\infty)$ z założeniem strefy $(-\infty;\; 2)$:

      $$
      S_{\text{I}} = [-1;\; +\infty) \cap (-\infty;\; 2) = [-1;\; 2)
      $$
  - question: 'Z trzech stref metody przedziałów otrzymano rozwiązania cząstkowe: $S_{\text{I}} = (-3;\; 1)$, $S_{\text{II}} = [1;\; 4)$ oraz $S_{\text{III}} = \emptyset$. Jak najprościej zapisać ostateczny zbiór rozwiązań nierówności?'
    options:
      - text: '$x \in \emptyset$'
        feedback: 'Zbiór pusty wynikałby z wzięcia części wspólnej wszystkich stref. Na końcu metody przedziałów bierzemy **sumę** zbiorów ($S_{\text{I}} \cup S_{\text{II}} \cup S_{\text{III}}$).'
      - text: '$x \in (-3;\; 4]$'
        feedback: 'Prawy kraniec $4$ nie należy do przedziału $[1;\; 4)$, więc musi pozostać otwarty.'
      - text: '$x \in (-3;\; 4)$'
        correct: true
      - text: '$x \in (-3;\; 1) \cup (1;\; 4)$'
        feedback: 'Liczba $1$ należy do przedziału $S_{\text{II}} = [1;\; 4)$, więc w punkcie $1$ nie ma dziury – oba przedziały sklejają się w jeden przedział $(-3;\; 4)$.'
    explanation: |
      Ostateczny zbiór rozwiązań jest sumą wyników ze wszystkich stref:

      $$
      S = (-3;\; 1) \cup [1;\; 4) \cup \emptyset = (-3;\; 4)
      $$

      Liczba $1$ należy do $S_{\text{II}}$, więc kawałki $(-3;\; 1)$ oraz $[1;\; 4)$ sklejają się bez przerwy.
```

## Podsumowanie

```callout
kind: zapamietaj
title: Podsumowanie lekcji
text: |
  - **Kiedy metoda przedziałów?** Zawsze, gdy w nierówności niewiadoma $x$ występuje poza wartością bezwzględną (np. $\lvert 2x - 4 \rvert \le x + 1$) albo gdy występują co najmniej dwie wartości bezwzględne.
  - **Zdejmuj moduły zawsze w nawiasie**: dla $w < 0$ pisz $-(w)$, pamiętając, że podwójny minus $-\bigl(-(w)\bigr)$ zamienia się w $+w$.
  - **Złota reguła działań na zbiorach**: wewnątrz każdej strefy bierzesz **część wspólną ($\cap$)** wyniku z założeniem strefy, a na samym końcu bierzesz **sumę ($\cup$)** wyników ze wszystkich stref.
  - **Gdy znika $x$**: nierówność prawdziwa (np. $4 \ge 4$) w strefie $P$ daje wyłącznie całą strefę $P$ (nigdy całe $\mathbb{R}$ na tym etapie!), a sprzeczność (np. $6 < 2$) daje zbiór pusty $\emptyset$.
```
