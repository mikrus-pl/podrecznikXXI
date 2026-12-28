---
title: "Sztuka uzasadniania: jak krok po kroku napisać bezbłędny dowód algebraiczny, arytmetyczny i geometryczny?"
requirements: ["I.2", "VIII.11"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego nawet kilkadziesiąt udanych przykładów nie dowodzi twierdzenia ogólnego, ale jeden kontrprzykład natychmiast je obala,
  - napiszesz poprawny dowód nierówności przez zwinięcie w kwadrat z właściwym kierunkiem wnioskowania (bez zakładania tezy),
  - przeprowadzisz dowód podzielności, wykorzystując zapis parzystości, rozkład na czynniki oraz własności iloczynu kolejnych liczb całkowitych,
  - uzasadnisz zależności geometryczne za pomocą rachunku kątów i podobieństwa trójkątów oraz wykryjesz ukryte błędy w fałszywych „dowodach”.
keywords: [dowód matematyczny, kontrprzykład, zwinięcie w kwadrat, kierunek wnioskowania, podzielność, podobieństwo trójkątów, fałszywy dowód]
---

## Czterdzieści trafień pod rząd – i katastrofa w 41. kroku

Dlaczego w matematyce, programowaniu i kryptografii nie wystarcza sprawdzenie wzoru na kilku przykładach? W lotnictwie, bankowości czy zadaniach otwartych na maturze potrzebujesz pewności, że dana reguła działa w **każdym** możliwym przypadku, a nie tylko w tych, które akurat przyszły Ci do głowy.

W tej lekcji poznasz cztery niezawodne techniki budowania szczelnych dowodów: nierówności, podzielności, geometrii oraz wykrywania ukrytych błędów. Odblokujesz umiejętność pewnego zdobywania punktów za zadania typu „wykaż, że...” bez zgadywania i bez błędów logicznych.

```recap
title: Zanim zaczniesz – narzędzia, na których opierają się dowody
prompt: Dowody korzystają ze wzorów skróconego mnożenia, własności podzielności oraz faktów z geometrii płaskiej. Otwórz wybraną kartę, aby odświeżyć podstawy.
tabs:
  - label: Wzory skróconego mnożenia
    text: 'Kwadrat sumy i różnicy ($(a \pm b)^2 = a^2 \pm 2ab + b^2$) oraz różnica kwadratów ($a^2 - b^2 = (a - b)(a + b)$) pozwalają zwijać wyrażenia w kwadraty i rozkładać je na czynniki.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-4
  - label: Podzielność i dzielenie z resztą
    text: 'Każdą liczbę parzystą zapisujemy jako $2k$, a nieparzystą jako $2k + 1$ (gdzie $k$ jest liczbą całkowitą). Rozkład na czynniki natychmiast odsłania dzielniki wyrażenia.'
    link: /lekcja/pp2026-lo-2-matematyka-podstawowy/dzielenie-z-reszta-i-kongruencje-intuicja
  - label: Podobieństwo trójkątów
    text: 'Dwa trójkąty o dwóch parach równych kątów są podobne (cecha `KK`), co oznacza, że stosunki ich odpowiednich boków są równe.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-1
  - label: Kąty wpisane w okrąg
    text: 'Kąty wpisane oparte na tym samym łuku okręgu mają tę samą miarę – każdy jest połową kąta środkowego opartego na tym łuku.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-iv-4
```

W 1772 roku szwajcarski matematyk Leonhard Euler odkrył ciekawy wzór:

$$
W(n) = n^2 + n + 41
$$

Przypomnijmy: **liczba pierwsza** to liczba naturalna większa od $1$, która dzieli się wyłącznie przez $1$ i samą siebie (np. $2, 3, 5, 41$). Sprawdź, jakie wartości daje wzór Eulera dla kolejnych liczb naturalnych $n$:

- dla $n = 0$: $0^2 + 0 + 41 = 41$ – **liczba pierwsza!**
- dla $n = 1$: $1^2 + 1 + 41 = 43$ – **liczba pierwsza!**
- dla $n = 2$: $2^2 + 2 + 41 = 47$ – **liczba pierwsza!**
- dla $n = 3$: $3^2 + 3 + 41 = 53$ – **liczba pierwsza!**
- ...
- dla $n = 39$: $39^2 + 39 + 41 = 1\,601$ – nadal **liczba pierwsza!**

Aż **czterdzieści kolejnych liczb** (od $n = 0$ do $n = 39$) daje bez pudła liczby pierwsze! Gdyby kierować się zdrowym rozsądkiem z życia codziennego, niemal każdy ogłosiłby: „Działa 40 razy pod rząd, więc wzór $n^2 + n + 41$ daje liczby pierwsze dla każdej liczby naturalnej $n$!”.

A potem podstawiasz **$n = 40$**:

```derivation
title: 'Sprawdźmy dla n = 40: kiedy wzór Eulera zawodzi?'
task: 'W(40) = 40^2 + 40 + 41'
idea: 'Zamiast liczyć $40^2$ i szukać dzielników na ślepo, szukamy wspólnego czynnika składników. Liczba, którą da się zapisać jako iloczyn dwóch liczb większych od $1$, nie jest pierwsza.'
steps:
  - eq: 'W(40) = 40^2 + 40 + 41'
    op: 'Wyłączamy $40$ z pierwszych dwóch składników'
    why: 'Rozdzielność mnożenia: $40^2 + 40 = 40 \cdot 40 + 40 \cdot 1 = 40 \cdot (40 + 1)$.'
  - eq: 'W(40) = 40 \cdot (40 + 1) + 41'
    op: 'W nawiasie $40 + 1 = 41$'
    why: 'W nawiasie pojawia się $41$ – ta sama liczba co ostatni składnik. To sygnał, że $41$ da się wyłączyć z całej sumy.'
  - eq: 'W(40) = 40 \cdot 41 + 41'
    op: 'Wyłączamy $41$ przed nawias'
    why: 'Ostatnie $41$ to $1 \cdot 41$: czterdzieści razy $41$ i jeszcze raz $41$ to razem $(40 + 1)$ razy $41$.'
  - eq: 'W(40) = (40 + 1) \cdot 41'
final: 'W(40) = 41 \cdot 41 = 41^2 = 1\,681'
result: 'Liczba $1\,681 = 41^2$ dzieli się przez $41$ – **nie jest liczbą pierwszą!** Cała „murowana” hipoteza rozsypuje się w drobny mak.'
```

## Głębokie „dlaczego?”: przykład nie dowodzi, kontrprzykład obala tezę

Zanim napiszesz pierwszy dowód, rozróżnij dwa podstawowe pojęcia każdego twierdzenia: **założenie** i **tezę**. **Założenie** to zbiór faktów, które masz dane na starcie (np. „$n$ jest liczbą całkowitą nieparzystą”). **Teza** to zdanie, które dopiero masz wykazać (np. „$n^2 - 1$ dzieli się przez $8$”) – nigdy nie wolno jej przyjmować jako gotowej prawdy na początku rozumowania!

Różnica między **udowodnieniem** a **obaleniem** twierdzenia ogólnego przypomina zdanie: *„Wszystkie łabędzie na świecie są białe”*.

- Jeśli pokażesz sto, a nawet milion białych łabędzi, wciąż nie masz pewności, czy gdzieś nie pływa jeden czarny. W matematyce liczb jest nieskończenie wiele, więc sprawdzenie dla $n = 1, 2, 3$ i $100$ **nigdy nie jest dowodem**. Aby udowodnić twierdzenie dla *wszystkich* liczb, musisz użyć ogólnego rozumowania na symbolach ($a, b, n$), obejmującego każdy przypadek naraz.
- Aby natomiast **obalić** fałszywą **hipotezę** (czyli przypuszczenie czekające na sprawdzenie), wystarczy wskazać **jednego czarnego łabędzia** – czyli **kontrprzykład** (tak jak $n = 40$ dla wzoru $n^2 + n + 41$).

```callout
kind: definicja
title: Założenie, teza, dowód wprost i kontrprzykład
text: |
  - **Założenie** to warunki podane na początku zadania, z których wolno korzystać. **Teza** to wniosek, do którego dopiero musisz dojść.
  - **Dowód wprost** to szczelny łańcuch logicznych kroków prowadzący bezpośrednio od przyjętych założeń i znanych twierdzeń do tezy dla **wszystkich** obiektów spełniających założenia.
  - **Kontrprzykład** to **jeden konkretny przypadek**, który spełnia wszystkie założenia zdania, ale łamie jego tezę. Jeden kontrprzykład całkowicie i nieodwołalnie obala zdanie ogólne („dla każdego...”).
```

Dobra wiadomość: w szkolnej matematyce niemal wszystkie dowody korzystają z **czterech powtarzalnych, niezawodnych technik**. Poznaj każdą z nich krok po kroku!

## Technika 1: Dowody nierówności przez zwinięcie w kwadrat

Najważniejsze narzędzie w dowodach algebraicznych to prosta własność **liczb rzeczywistych** (wszystkich liczb leżących na osi liczbowej, oznaczanych symbolem $\mathbb{R}$):

$$
x^2 \ge 0 \quad \text{oraz} \quad x^2 + y^2 \ge 0 \quad \text{dla dowolnych } x, y \in \mathbb{R}
$$

Kwadrat każdej liczby rzeczywistej jest nieujemny (większy od zera lub równy zeru). Twoim celem w dowodzie nierówności jest takie przekształcenie wyrażenia, aby otrzymać **kwadrat wyrażenia** albo **sumę kwadratów**.

```callout
kind: uwaga
title: Najważniejsza pułapka – kierunek wnioskowania!
text: |
  W matematyce symbol $\implies$ oznacza **wynikanie jednostronne** („jeśli A, to B”, bez gwarancji w drugą stronę), a symbol $\iff$ oznacza **równoważność** (oba zdania są jednocześnie prawdziwe lub jednocześnie fałszywe). Spójrz na absurd, gdy zaczniemy od zdania fałszywego:

  $$
  -1 = 1
  $$

  Podnosimy obie strony do kwadratu (przejście jednostronne $\implies$):

  $$
  (-1)^2 = 1^2
  $$

  Otrzymujemy zdanie prawdziwe:

  $$
  1 = 1
  $$

  Jeśli wyjdziesz od tezy $T$ i po drodze użyjesz jednostronnego wnioskowania ($T \implies \text{prawda}$), niczego nie dowodzisz – z fałszu też da się w jedną stronę wyprowadzić prawdę! Masz **dwa w 100% bezbłędne sposoby zapisu**:
  1. **Sposób kuloodporny ($L - P$):** Zaczynasz wyłącznie od obliczenia różnicy lewej i prawej strony ($L - P$). Przekształcasz ją znakami równości aż do kwadratu lub sumy kwadratów, a na końcu stwierdzasz, że $L - P \ge 0$, czyli $L \ge P$. Nigdy nie zakładasz tezy!
  2. **Sposób równoważności ($\iff$):** Przekształcasz tezę wyłącznie ruchami odwracalnymi (przenoszenie wyrazów, mnożenie lub dzielenie przez znaną liczbę dodatnią, grupowanie). Na każdym kroku stawiasz $\iff$, a na końcu dopisujesz: *„Ponieważ przekształcenia były równoważne, a ostatnia nierówność jest prawdziwa dla wszystkich $a, b \in \mathbb{R}$, prawdziwa jest również nierówność wyjściowa”*.
```

```scene
model: matematyka/kwadrat-wzorow
title: 'Przypomnij sobie w obrazie: (a − 1)²'
caption: 'Kwadrat $a^2$ z odciętym paskiem z prawej i z dołu. Każda kratka to $1$ – policz, ile zostaje. Przyciskiem albo suwakiem „Etap” przechodzisz dalej.'
height: 440
params: { tryb: roznica }
controls:
  - { id: a, label: 'Bok a', type: slider, min: 2, max: 8, step: 1, value: 5 }
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
steps:
  - title: Kwadrat a²
    text: 'Zaczynamy od kwadratu $a^2$ dla $a = 5$, czyli $25$ kratek.'
    state: { a: 5, b: 1, etap: 0 }
  - title: Odcinamy dwa paski a · 1
    text: 'Z prawej i z dołu odcinamy paski $a \cdot 1$ – razem $2a$. Narożną kratkę odcięliśmy przy tym dwa razy.'
    state: { a: 5, b: 1, etap: 2 }
  - title: Oddajemy jedną kratkę
    text: 'Zostaje kwadrat $(a - 1)^2 = a^2 - 2a + 1$. Właśnie tak w dowodzie „zwijamy” $a^2 - 2a + 1$ w kwadrat, który na pewno jest $\ge 0$.'
    state: { a: 5, b: 1, etap: 3 }
  - title: Twoja kolej
    text: 'Ustaw $a = 3$ i policz kratki: $9 - 2 \cdot 3 + 1 = 4 = (3 - 1)^2$. Sprawdź jeszcze jedno $a$ – za każdym razem zostaje kwadrat.'
    state: { a: 3, b: 1, etap: 3 }
parts:
  - id: kwadrat-a
    name: Kwadrat a²
    text: 'Pole $a \cdot a$.'
  - id: kwadrat-roznicy
    name: Kwadrat (a − 1)²
    text: 'To, co zostaje po odcięciu pasków i oddaniu narożnika.'
```

### Przykład 1 (dowód nierówności): Sposób kuloodporny L − P

**Teza:** Wykaż, że dla dowolnych liczb rzeczywistych $a, b$ zachodzi nierówność:

$$
a^2 + b^2 + 2 \ge 2a + 2b
$$

```derivation
title: 'Przykład 1: Dowód nierówności sposobem kuloodpornym L − P'
task: 'a^2 + b^2 + 2 \ge 2a + 2b'
idea: 'Nie zakładamy tezy – badamy znak różnicy $L - P$. Jeśli uda się ją zapisać jako sumę kwadratów, będzie nieujemna, bo kwadrat każdej liczby rzeczywistej jest $\ge 0$. Pomoże wzór skróconego mnożenia $(x - 1)^2 = x^2 - 2x + 1$.'
steps:
  - eq: 'L - P = (a^2 + b^2 + 2) - (2a + 2b)'
    op: 'Opuszczamy nawiasy i porządkujemy wyrazy'
    why: 'Minus przed nawiasem zmienia znak każdego składnika w środku: $-(2a + 2b) = -2a - 2b$. Potem stawiamy obok siebie wyrazy z $a$ i osobno wyrazy z $b$ – kolejność dodawania nie ma znaczenia.'
  - eq: 'L - P = a^2 - 2a + b^2 - 2b + 2'
    op: 'Rozbijamy $2 = 1 + 1$ i grupujemy'
    why: 'Para $a^2 - 2a$ to prawie $(a - 1)^2 = a^2 - 2a + 1$ – brakuje tylko jedynki. Tak samo para z $b$. Dwójka daje każdej parze po jednej jedynce.'
  - eq: 'L - P = (a^2 - 2a + 1) + (b^2 - 2b + 1)'
    op: 'Zwijamy oba nawiasy ze wzoru $(x - 1)^2 = x^2 - 2x + 1$'
  - eq: 'L - P = (a - 1)^2 + (b - 1)^2'
    op: 'Oceniamy znak sumy kwadratów'
    why: 'Kwadrat liczby rzeczywistej nie jest ujemny: dodatnia razy dodatnia i ujemna razy ujemna dają wynik dodatni, a $0 \cdot 0 = 0$. Suma dwóch liczb nieujemnych też jest nieujemna – dla dowolnych $a, b$.'
  - label: 'Wniosek'
    eq: 'L - P \ge 0'
    op: 'Dodajemy $P = 2a + 2b$ do obu stron'
    why: 'Nieujemna różnica oznacza, że lewa strona jest nie mniejsza od prawej. Dodanie tej samej liczby do obu stron nie zmienia kierunku nierówności.'
final: 'a^2 + b^2 + 2 \ge 2a + 2b'
result: 'Nierówność jest prawdziwa dla wszystkich $a, b \in \mathbb{R}$, co kończy dowód. (Dodatkowy bonus: równość zachodzi wyłącznie wtedy, gdy jednocześnie $a = 1$ oraz $b = 1$.)'
```

## Technika 2: Dowody podzielności (arytmetyczne)

Gdy masz udowodnić, że pewne wyrażenie dzieli się przez liczbę $d$ (np. $2, 3, 4, 6, 8$), pracujesz na **liczbach całkowitych** (czyli $\ldots, -2, -1, 0, 1, 2, \ldots$, oznaczanych symbolem $\mathbb{Z}$). Sięgnij po trzy niezawodne klocki:

| Narzędzie arytmetyczne | Jak je zapisać? | Co daje w dowodzie? |
|---|---|---|
| Zapis parzystości lub reszty | parzysta: $2k$; nieparzysta: $2k + 1$; reszty z dzielenia przez $3$: $3k, 3k+1, 3k+2$ ($k \in \mathbb{Z}$) | Zamienia słowny warunek („liczba nieparzysta”) na konkretny wzór algebraiczny |
| Wyłączenie dzielnika przed nawias | $d \cdot (\text{liczba całkowita})$ | Bezpośrednio z definicji oznacza podzielność przez $d$ |
| Iloczyn kolejnych liczb całkowitych | $k(k + 1)$ lub $(n - 1)n(n + 1)$ | Iloczyn dwóch kolejnych dzieli się przez $2$; iloczyn trzech kolejnych dzieli się przez $2 \cdot 3 = 6$ |

### Przykład 2 (dowód podzielności): Kwadrat liczby nieparzystej minus 1

**Teza:** Wykaż, że dla każdej liczby całkowitej nieparzystej $n$ liczba $n^2 - 1$ jest podzielna przez $8$.

```derivation
title: 'Przykład 2: Dowód podzielności przez 8'
task: 'n = 2k + 1 \;\Rightarrow\; n^2 - 1 \text{ dzieli się przez } 8'
idea: 'Liczba dzieli się przez $8$, gdy da się ją zapisać jako $8 \cdot (\text{liczba całkowita})$. Plan: słowo „nieparzysta” zamieniamy na wzór $n = 2k + 1$, rozkładamy $n^2 - 1$ na czynniki i szukamy w nich czwórki oraz jeszcze jednej dwójki.'
steps:
  - text: 'Ponieważ $n$ jest liczbą całkowitą nieparzystą, istnieje liczba całkowita $k \in \mathbb{Z}$ taka, że:'
    eq: 'n = 2k + 1'
    op: 'Wstawiamy $n = 2k + 1$ do $n^2 - 1$'
    why: 'Każda liczba nieparzysta to liczba parzysta $2k$ plus $1$. Słowny warunek zamieniamy na wzór, na którym można rachować.'
  - eq: 'n^2 - 1 = (2k + 1)^2 - 1'
    op: 'Rozwijamy kwadrat sumy'
    why: 'Ze wzoru $(a + b)^2 = a^2 + 2ab + b^2$: $(2k)^2 = 4k^2$, $2 \cdot 2k \cdot 1 = 4k$ i $1^2 = 1$.'
  - eq: 'n^2 - 1 = (4k^2 + 4k + 1) - 1'
    op: 'Redukujemy $1 - 1 = 0$'
  - eq: 'n^2 - 1 = 4k^2 + 4k'
    op: 'Wyłączamy wspólny czynnik $4k$ przed nawias'
    why: 'Rozkład na czynniki odsłania dzielniki wyrażenia. Widać już czynnik $4$ – do $8$ brakuje jeszcze jednej dwójki.'
  - eq: 'n^2 - 1 = 4k(k + 1)'
    op: 'Iloczyn $k(k + 1)$ jest parzysty: $k(k + 1) = 2m$, $m \in \mathbb{Z}$'
    why: '$k$ i $k + 1$ to dwie kolejne liczby całkowite, a z dwóch kolejnych liczb jedna jest parzysta – więc ich iloczyn też. Bez tego kroku dowód zatrzymałby się na podzielności przez $4$!'
final: 'n^2 - 1 = 4 \cdot 2m = 8m'
result: 'Ponieważ $m \in \mathbb{Z}$, liczba $n^2 - 1 = 8m$ jest podzielna przez $8$ dla każdej liczby całkowitej nieparzystej $n$.'
```

## Technika 3: Dowody geometryczne – kąt, przystawanie, podobieństwo

W dowodzie geometrycznym zawsze zaczynaj od **czytelnego rysunku** z zaznaczonymi równymi odcinkami, kątami i prostymi równoległymi. Następnie dopasuj narzędzie do tego, co masz udowodnić:

- Masz udowodnić **równość odcinków albo kątów**? Szukaj **trójkątów przystających** (czyli identycznych co do kształtu i rozmiaru – cechy `BBB`, `BKB`, `KBK`) lub równych kątów. Przypomnijmy: **kąty wierzchołkowe** leżą naprzeciw siebie przy dwóch przecinających się prostych i są równe.
- Masz udowodnić **równość iloczynów odcinków** (np. $\lvert PA \rvert \cdot \lvert PB \rvert = \lvert PC \rvert \cdot \lvert PD \rvert$) albo **proporcję**? Szukaj **trójkątów podobnych** (o tym samym kształcie i proporcjonalnych bokach, ale niekoniecznie tej samej wielkości) z cechy **kąt–kąt (`KK`)**!

W dowodach z okręgami kluczową rolę odgrywają dwa pojęcia. **Cięciwa okręgu** to odcinek łączący dwa różne punkty leżące na okręgu (najdłuższa cięciwa to średnica). **Kąt wpisany** ma wierzchołek na okręgu, a jego ramionami są dwie cięciwy – wszystkie kąty wpisane oparte na tym samym łuku są równe. Zobacz to na żywo:

```scene
model: matematyka/kat-wpisany
title: 'Przypomnij sobie w obrazie: kąty wpisane na tym samym łuku'
caption: 'Przeciągaj punkt $C$ po okręgu (poza łukiem $AB$). Kąt wpisany $ACB$ się nie zmienia – na tym opiera się krok 2 dowodu o cięciwach.'
height: 440
params: { tryb: katy }
controls:
  - { id: srodkowy, label: Pokaż kąt środkowy, type: toggle, value: false }
steps:
  - title: Kąt wpisany oparty na łuku
    text: 'Wierzchołek $C$ leży na okręgu, ramiona przechodzą przez $A$ i $B$. Kąt opiera się na łuku $AB$, na którym nie leży $C$.'
    state: { a: 210, b: 330, c: 100, srodkowy: false }
  - title: Inny wierzchołek – ten sam kąt
    text: 'Przesuwamy $C$ w inne miejsce okręgu. Dopóki nie wejdzie na łuk $AB$, kąt ma tę samą miarę.'
    state: { a: 210, b: 330, c: 150, srodkowy: false }
  - title: Dlaczego?
    text: 'Każdy taki kąt jest połową kąta środkowego $AOB$ opartego na tym samym łuku – a kąt środkowy jest tylko jeden.'
    focus: kat-srodkowy
    state: { a: 210, b: 330, c: 60, srodkowy: true }
  - title: Twoja kolej
    text: 'Przeciągnij $A$ albo $B$: zmienia się łuk, więc zmieniają się oba kąty – ale wszystkie kąty wpisane oparte na nowym łuku znów są równe.'
    state: { a: 240, b: 340, c: 120, srodkowy: true }
parts:
  - id: kat-wpisany
    name: Kąt wpisany ACB
    text: 'Wierzchołek na okręgu, ramiona to cięciwy.'
  - id: kat-srodkowy
    name: Kąt środkowy AOB
    text: 'Dwa razy większy od każdego kąta wpisanego opartego na tym samym łuku.'
  - id: luk
    name: Łuk AB
    text: 'Łuk, na którym nie leży wierzchołek kąta wpisanego.'
```

### Przykład 3 (dowód geometryczny): Twierdzenie o dwóch przecinających się cięciwach

**Teza:** Dwie różne cięciwy $AB$ i $CD$ okręgu przecinają się wewnątrz okręgu w punkcie $P$. Wykaż, że $\lvert PA \rvert \cdot \lvert PB \rvert = \lvert PC \rvert \cdot \lvert PD \rvert$.

**Szkic sytuacji:** łączymy punkt $A$ z $C$ oraz $B$ z $D$, aby utworzyć dwa trójkąty. Ponieważ cięciwy przecinają się wewnątrz okręgu, punkty $C$ i $D$ leżą po przeciwnych stronach prostej $AB$. Na okręgu punkty układają się więc w kolejności $A, D, B, C$.

```text
          A             D
          |\           /|
          | \         / |
          |  \       /  |
          |   \     /   |
          |    \   /    |
          |     \ /     |
          |      P      |
          |     / \     |
          |    /   \    |
          |   /     \   |
          |  /       \  |
          | /         \ |
          |/           \|
          C             B
  (punkty A, D, B, C leza na jednym okregu)
```

```derivation
title: 'Przykład 3: Dowód twierdzenia o przecinających się cięciwach'
intro: 'Ponieważ punkt $P$ leży ściśle wewnątrz okręgu, a cięciwy są różne, powstają dwa trójkąty $\triangle PAC$ oraz $\triangle PDB$.'
task: '\lvert PA \rvert \cdot \lvert PB \rvert = \lvert PC \rvert \cdot \lvert PD \rvert'
idea: 'Plan: pokazujemy, że trójkąty $PAC$ i $PDB$ są podobne – z cechy kąt–kąt wystarczą dwie pary równych kątów. W trójkątach podobnych odpowiednie boki są proporcjonalne, a z proporcji, mnożąc „na krzyż”, dostajemy równość iloczynów.'
steps:
  - text: 'Kąty przy wierzchołku $P$ są **kątami wierzchołkowymi**, więc są równe – każdy uzupełnia do $180^\circ$ ten sam kąt przyległy:'
    eq: '\lvert \sphericalangle APC \rvert = \lvert \sphericalangle DPB \rvert'
    op: 'Szukamy drugiej pary równych kątów'
    why: 'Do cechy podobieństwa kąt–kąt (`KK`) wystarczą dwie pary równych kątów – trzecia wynika z tego, że suma kątów trójkąta to $180^\circ$.'
  - text: 'Kąty $\sphericalangle CAP$ (czyli $\sphericalangle CAB$) oraz $\sphericalangle BDP$ (czyli $\sphericalangle CDB$) są **kątami wpisanymi opartymi na tym samym łuku $BC$**, a ich wierzchołki $A$ i $D$ leżą na tym samym łuku dopełniającym. Takie kąty są równe – każdy jest połową tego samego kąta środkowego:'
    eq: '\lvert \sphericalangle CAP \rvert = \lvert \sphericalangle BDP \rvert'
    op: 'Cecha podobieństwa kąt–kąt (`KK`)'
    why: 'Dwa kąty trójkąta $\triangle PAC$ są równe dwóm kątom trójkąta $\triangle PDB$. Odpowiadające sobie wierzchołki: $P \leftrightarrow P$, $A \leftrightarrow D$, $C \leftrightarrow B$ – ta kolejność decyduje o tym, które boki trafią do proporcji.'
  - eq: '\triangle PAC \sim \triangle PDB'
    op: 'Zapisujemy proporcję odpowiednich boków'
    why: 'W trójkątach podobnych każdy bok jednego jest tyle samo razy dłuższy od odpowiedniego boku drugiego. Według par wierzchołków bok $PA$ odpowiada bokowi $PD$, a $PC$ – bokowi $PB$.'
  - eq: '\frac{\lvert PA \rvert}{\lvert PD \rvert} = \frac{\lvert PC \rvert}{\lvert PB \rvert}'
    op: 'Mnożymy obie strony przez $\lvert PD \rvert \cdot \lvert PB \rvert$ („na krzyż”)'
    why: 'Wolno, bo długości odcinków są dodatnie – mnożymy przez liczbę różną od zera. Po lewej skraca się $\lvert PD \rvert$, po prawej $\lvert PB \rvert$.'
final: '\lvert PA \rvert \cdot \lvert PB \rvert = \lvert PC \rvert \cdot \lvert PD \rvert'
result: 'Równość iloczynów długości odcinków cięciw zachodzi, co kończy dowód.'
```

## Technika 4: Wykryj przestępstwo – słynny fałszywy dowód, że 2 = 1

Dobry matematyk nie tylko pisze własne dowody, ale potrafi też **demaskować błędy w cudzych**. Spójrz na słynny „dowód” równości $2 = 1$ i spróbuj samodzielnie namierzyć, w którym dokładnie wierszu ukryto oszustwo:

1. Załóżmy, że dla pewnej niezerowej liczby $a \neq 0$ zachodzi:

   $$
   a = b
   $$

2. Mnożymy obie strony przez $a$:

   $$
   a^2 = ab
   $$

3. Odejmujemy od obu stron $b^2$:

   $$
   a^2 - b^2 = ab - b^2
   $$

4. Rozkładamy lewą stronę ze wzoru skróconego mnożenia, a po prawej wyłączamy $b$:

   $$
   (a - b)(a + b) = b(a - b)
   $$

5. Dzielimy obie strony przez $(a - b)$:

   $$
   a + b = b
   $$

6. Skoro $a = b$, podstawiamy $b$ w miejsce $a$:

   $$
   b + b = b
   $$

   Po redukcji wyrazów podobnych otrzymujemy:

   $$
   2b = b
   $$

7. Dzielimy obie strony przez $b$ (wolno, bo $b = a \neq 0$):

   $$
   2 = 1
   $$

**Gdzie ukryto przestępstwo?** W **kroku 5**!
Skoro na samym początku przyjęto założenie $a = b$, to wyrażenie w nawiasie $(a - b)$ wynosi dokładnie **zero**! Dzielenie obu stron przez $(a - b)$ jest więc **zakazanym dzieleniem przez $0$**. Równość $0 \cdot (a + b) = b \cdot 0$ jest zawsze prawdziwa (daje $0 = 0$), ale skasowanie zera z obu stron pozwala „udowodnić” każdą bzdurę (np. z $0 \cdot 5 = 0 \cdot 100$ wyszłoby $5 = 100$).

```callout
kind: zapamietaj
title: Checklista anty-błędowa dla każdego dowodu
text: |
  Zanim postawisz kropkę na końcu dowodu, sprawdź 4 rzeczy:
  - Czy w dowodzie nierówności nie zakładasz tezy (czy wychodzisz od $L - P$, albo pilnujesz równoważności $\iff$ na każdym kroku)?
  - Czy nigdzie nie dzielisz przez wyrażenie z literami, które mogłoby okazać się równe **zeru**?
  - Czy mnożąc nierówność przez wyrażenie z literami, znasz jego **znak** (dodatni czy ujemny)?
  - Czy ostatnie zdanie wyraźnie zamyka rozumowanie, łącząc wynik rachunków z tezą zadania?
```

## Poćwicz samodzielnie

```reveal
title: 'Zadanie 1: Dowód nierówności przez zwinięcie w kwadrat'
prompt: 'Wykaż, że dla dowolnych liczb rzeczywistych $x$ i $y$ zachodzi nierówność $x^2 + 4y^2 \ge 4xy$.'
hint: 'Oblicz różnicę $L - P = x^2 + 4y^2 - 4xy$ i przypomnij sobie wzór skróconego mnożenia $(a - b)^2 = a^2 - 2ab + b^2$.'
idea: 'Nie zakładamy tezy – badamy znak różnicy $L - P$. Szukamy w niej kwadratu różnicy $(a - b)^2 = a^2 - 2ab + b^2$, bo kwadrat liczby rzeczywistej nigdy nie jest ujemny.'
steps:
  - eq: 'L - P = x^2 + 4y^2 - 4xy'
    op: 'Przestawiamy $-4xy$ do środka'
    why: 'Kolejność składników nie ma znaczenia. Ustawiamy je jak we wzorze $a^2 - 2ab + b^2$: kwadrat, podwojony iloczyn, kwadrat.'
  - eq: 'L - P = x^2 - 4xy + 4y^2'
    op: 'Zapisujemy $4y^2 = (2y)^2$ i $4xy = 2 \cdot x \cdot (2y)$'
    why: 'Dopasowujemy wzór: $a = x$, a $b$ w kwadracie ma dać $4y^2$, więc $b = 2y$. Sprawdzamy środek: $2ab = 2 \cdot x \cdot 2y = 4xy$ – pasuje.'
  - eq: 'L - P = x^2 - 2 \cdot x \cdot (2y) + (2y)^2'
    op: 'Zwijamy ze wzoru $a^2 - 2ab + b^2 = (a - b)^2$'
  - eq: 'L - P = (x - 2y)^2'
    op: 'Kwadrat liczby rzeczywistej jest nieujemny'
    why: 'Dla dowolnych $x, y$ liczba $x - 2y$ jest rzeczywista, a jej kwadrat to iloczyn dwóch liczb tego samego znaku (albo $0$) – nigdy nie jest ujemny.'
  - label: 'Wniosek'
    eq: 'L - P \ge 0'
    op: 'Dodajemy $P = 4xy$ do obu stron'
    why: 'Nieujemna różnica $L - P$ oznacza, że $L \ge P$. Dodanie tej samej liczby do obu stron nie zmienia kierunku nierówności.'
final: 'x^2 + 4y^2 \ge 4xy'
result: 'Nierówność $x^2 + 4y^2 \ge 4xy$ zachodzi dla wszystkich liczb rzeczywistych $x$ i $y$, co kończy dowód.'
```

```reveal
title: 'Zadanie 2: Dowód podzielności przez 6'
prompt: 'Wykaż, że dla każdej liczby całkowitej $n$ liczba $n^3 - n$ jest podzielna przez $6$.'
hint: 'Wyłącz $n$ przed nawias, a potem rozłóż $n^2 - 1$ ze wzoru na różnicę kwadratów! Co rozpoznasz w powstałym iloczynie?'
idea: 'Plan: rozkładamy $n^3 - n$ na czynniki i rozpoznajemy iloczyn trzech kolejnych liczb całkowitych. Wśród nich zawsze jest liczba parzysta i liczba podzielna przez $3$.'
steps:
  - eq: 'n^3 - n'
    op: 'Wyłączamy $n$ przed nawias'
    why: '$n^3 = n \cdot n^2$, a $n = n \cdot 1$, więc z rozdzielności mnożenia $n^3 - n = n(n^2 - 1)$.'
  - eq: 'n(n^2 - 1)'
    op: 'Rozkładamy $n^2 - 1$ ze wzoru $a^2 - b^2 = (a - b)(a + b)$'
    why: 'Ponieważ $1 = 1^2$, wyrażenie $n^2 - 1$ jest różnicą kwadratów.'
  - eq: 'n(n - 1)(n + 1)'
    op: 'Ustawiamy czynniki rosnąco'
    why: 'Kolejność czynników nie zmienia iloczynu. Po uporządkowaniu widać trzy kolejne liczby całkowite.'
  - eq: '(n - 1) \cdot n \cdot (n + 1)'
    op: 'Szukamy dzielników $2$ i $3$'
    why: 'Co druga liczba całkowita jest parzysta, więc wśród trzech kolejnych jest co najmniej jedna parzysta. Co trzecia dzieli się przez $3$, więc wśród trzech kolejnych jest dokładnie jedna taka.'
  - eq: '(n - 1) \cdot n \cdot (n + 1) \text{ dzieli się przez } 2 \text{ i przez } 3'
    op: 'Łączymy obie podzielności'
    why: 'Liczby $2$ i $3$ są względnie pierwsze (nie mają wspólnego dzielnika większego od $1$), więc liczba podzielna przez każdą z nich dzieli się przez ich iloczyn $2 \cdot 3 = 6$.'
final: 'n^3 - n = (n - 1)n(n + 1) \text{ dzieli się przez } 6'
result: 'Dla każdej liczby całkowitej $n$ liczba $n^3 - n = (n - 1)n(n + 1)$ jest zawsze podzielna przez $6$.'
```

```reveal
title: 'Zadanie 3: Prawda czy fałsz? Polowanie na kontrprzykład'
prompt: 'Oceń prawdziwość zdania: *„Dla każdej liczby rzeczywistej $a$ zachodzi nierówność $a^2 \ge a$”*. Jeśli zdanie jest prawdziwe – udowodnij je; jeśli fałszywe – wskaż kontrprzykład.'
hint: 'Nie sprawdzaj tylko liczb całkowitych! Sprawdź ułamek dodatni mniejszy od $1$, na przykład $a = \frac{1}{2}$.'
idea: 'Zdanie „dla każdego $a$” obala jeden kontrprzykład. Szukamy go wśród ułamków z przedziału $(0, 1)$: mnożenie przez liczbę mniejszą od $1$ zmniejsza, więc $a \cdot a$ wychodzi mniejsze od $a$.'
steps:
  - text: 'Zdanie jest **fałszywe**. Wybieramy liczbę rzeczywistą z przedziału $(0, 1)$:'
    eq: 'a = \frac{1}{2}'
    op: 'Liczymy lewą stronę $a^2$'
    why: '$a^2 = a \cdot a$ to tu „połowa z połowy”. Dla liczb całkowitych kwadrat nie jest mniejszy od liczby – dlatego samo sprawdzanie ich jest złudne.'
  - eq: 'a^2 = \left(\frac{1}{2}\right)^2 = \frac{1}{4}'
    op: 'Zapisujemy $a$ z mianownikiem $4$'
    why: 'Ułamki o wspólnym mianowniku porównujemy po licznikach.'
  - eq: 'a = \frac{1}{2} = \frac{2}{4}'
    op: 'Porównujemy obie strony nierówności'
final: 'a^2 = \frac{1}{4} < \frac{2}{4} = a'
result: 'Zdanie jest **fałszywe** – pojedynczy kontrprzykład $a = \frac{1}{2}$ natychmiast je obala. *(W ogólności nierówność nie zachodzi dla każdego $a \in (0, 1)$.)*'
```

## Ułóż dowód w poprawnej kolejności logicznej

```order
title: 'Ułóż kroki dowodu nierówności x² + y² + 13 ≥ 4x + 6y'
task: 'Uporządkuj cztery etapy kuloodpornego dowodu metodą L − P od początku do wniosku końcowego.'
items:
  - 'Obliczamy różnicę lewej i prawej strony bez zakładania tezy: $L - P = x^2 + y^2 + 13 - 4x - 6y$.'
  - 'Grupujemy wyrazy z $x$ i z $y$ oraz rozbijamy liczbę $13$ na sumę $4 + 9$: $(x^2 - 4x + 4) + (y^2 - 6y + 9)$.'
  - 'Zwijamy oba nawiasy ze wzorów skróconego mnożenia w kwadraty różnic: $(x - 2)^2 + (y - 3)^2$.'
  - 'Ponieważ kwadraty liczb rzeczywistych są nieujemne, ich suma spełnia $(x - 2)^2 + (y - 3)^2 \ge 0$, więc $L \ge P$, co kończy dowód.'
```

## Sprawdź się

```quiz
title: Sprawdź, czy potrafisz myśleć jak recenzent dowodów
questions:
  - question: 'Sprawdzono pewną hipotezę dotyczącą wszystkich liczb naturalnych $n$ dla stu pierwszych liczb ($n = 1, 2, \ldots, 100$) i we wszystkich stu przypadkach okazała się prawdziwa. Co można z tego wywnioskować?'
    options:
      - text: 'Hipoteza nadal **nie jest udowodniona** – mimo stu udanych prób może zawieść dla większej liczby naturalnej (np. dla $n = 101$).'
        correct: true
      - text: 'Hipoteza jest udowodniona, bo sto kolejnych przypadków wyklucza zbieg okoliczności.'
        feedback: 'Pamiętaj o wielomianie Eulera $n^2 + n + 41$! Działał bezbłędnie przez $40$ kolejnych liczb (od $n = 0$ do $n = 39$) i zepsuł się dopiero przy $n = 40$. W matematyce da się skonstruować wzory psujące się dopiero przy $n = 10^{100}$!'
      - text: 'Hipoteza jest z pewnością fałszywa.'
        feedback: 'Stu udanych prób nie wystarczy ani do udowodnienia, ani do obalenia hipotezy – nadal nie wiemy, co dzieje się dla $n > 100$.'
      - text: 'Wystarczy sprawdzić jeszcze jedną liczbę, np. $n = 1000$, i wtedy dowód będzie kompletny.'
        feedback: 'Nawet milion sprawdzonych liczb nie zastąpi ogólnego dowodu dla dowolnego $n$.'
    explanation: 'Twierdzenie ogólne dotyczy nieskończenie wielu przypadków, więc skończona lista przykładów nigdy nie jest dowodem.'
  - question: 'W pozornym dowodzie równości $2 = 1$ (przy założeniu $a = b \neq 0$) z równości $(a - b)(a + b) = b(a - b)$ wywnioskowano $a + b = b$. Dlaczego to przejście jest błędne?'
    options:
      - text: 'Podzielono obie strony przez $(a - b)$, a przy założeniu $a = b$ wyrażenie $a - b$ jest równe $0$.'
        correct: true
      - text: 'Nie wolno rozkładać $a^2 - b^2$ na $(a - b)(a + b)$, gdy $a = b$.'
        feedback: 'Wzór $a^2 - b^2 = (a - b)(a + b)$ jest prawdziwy dla każdych $a, b \in \mathbb{R}$, również dla $a = b$ (daje wtedy prawdziwą równość $0 = 0$).'
      - text: 'Nie wolno mnożyć równości $a = b$ przez $a$.'
        feedback: 'Mnożenie obu stron równości przez dowolną liczbę (tu $a \neq 0$) jest w pełni poprawnym ruchem.'
      - text: 'Nie wolno odejmować $b^2$ od obu stron równania.'
        feedback: 'Odejmowanie tej samej liczby od obu stron równania zawsze zachowuje prawdziwość równości.'
    explanation: 'Dzielenie przez zero ukryte w wyrażeniu symbolicznym $(a - b)$ to klasyczny błąd pozwalający wyprowadzić fałszywą tezę z prawdziwych założeń.'
  - question: 'Które wyrażenie powstaje po przeniesieniu wszystkich składników nierówności $a^2 + 9b^2 \ge 6ab$ na lewą stronę i zwinięciu jej w kwadrat?'
    options:
      - text: '$(a - 3b)^2 \ge 0$'
        correct: true
      - text: '$(a - 9b)^2 \ge 0$'
        feedback: 'Rozwiń $(a - 9b)^2$: dostaniesz $a^2 - 18ab + 81b^2$, co nie zgadza się z $9b^2$ ani z $6ab$. Ponieważ $9b^2 = (3b)^2$, w nawiasie stoi $3b$.'
      - text: '$(a + 3b)^2 \ge 0$'
        feedback: 'Po przeniesieniu $6ab$ na lewą stronę zmienia znak na minus: $a^2 - 6ab + 9b^2 = (a - 3b)^2$.'
      - text: '$(a - 3b)(a + 3b) \ge 0$'
        feedback: '$(a - 3b)(a + 3b)$ daje $a^2 - 9b^2$, czyli różnicę kwadratów bez wyrazu środkowego $-6ab$.'
    explanation: |
      Po przeniesieniu $6ab$ na lewą stronę otrzymujemy:

      $$
      a^2 - 6ab + 9b^2 \ge 0
      $$

      Rozpoznajemy wzór skróconego mnożenia z wyrazem $(3b)^2 = 9b^2$:

      $$
      a^2 - 2 \cdot a \cdot (3b) + (3b)^2 \ge 0
      $$

      Po zwinięciu w kwadrat różnicy dostajemy:

      $$
      (a - 3b)^2 \ge 0
      $$
  - question: 'Dla każdej liczby całkowitej $n$ rozważamy wyrażenie $3n^2 + 3n = 3n(n + 1)$. Przez jaką **największą** z poniższych liczb to wyrażenie jest **zawsze** podzielne?'
    options:
      - text: '$6$'
        correct: true
      - text: '$3$'
        feedback: 'Owszem, dzieli się przez $3$, ale szukamy **największej** z podanych liczb! Pamiętaj, że $n(n + 1)$ to iloczyn dwóch kolejnych liczb całkowitych, więc zawsze dzieli się też przez $2$.'
      - text: '$9$'
        feedback: 'Sprawdź kontrprzykład $n = 1$: $3 \cdot 1 \cdot 2 = 6$, a liczba $6$ nie dzieli się przez $9$!'
      - text: '$12$'
        feedback: 'Sprawdź kontrprzykład $n = 1$: $3 \cdot 1 \cdot 2 = 6$, co nie dzieli się przez $12$.'
    explanation: 'Iloczyn dwóch kolejnych liczb całkowitych $n(n + 1)$ jest zawsze parzysty (podzielny przez $2$), więc $3n(n + 1)$ dzieli się zawsze przez $3 \cdot 2 = 6$ (i dla $n = 1$ wynosi dokładnie $6$, więc większy gwarantowany dzielnik nie istnieje).'
```

## Podsumowanie

- **Przykłady nie dowodzą, kontrprzykład obala:** nawet $40$ udanych prób (jak w $n^2 + n + 41$) nie jest dowodem dla wszystkich liczb, ale jeden konkretny kontrprzykład ($n = 40$) natychmiast obala fałszywą tezę.
- **Dowód nierówności:** najbezpieczniej obliczyć różnicę $L - P$ (bez zakładania tezy!) i zwinąć ją do kwadratu albo sumy kwadratów, które zawsze są $\ge 0$. Jeśli przekształcasz tezę, używaj wyłącznie przejść równoważnych ($\iff$).
- **Dowód podzielności:** zapisuj warunki słowne za pomocą wzorów ($2k, 2k + 1$), wyłączaj dzielnik przed nawias i poluj na iloczyn kolejnych liczb całkowitych ($k(k + 1)$ dzieli się przez $2$, a $(n - 1)n(n + 1)$ przez $6$).
- **Dowód geometryczny:** zacznij od czytelnego rysunku z danymi, a potem dobierz narzędzie – rachunek kątów, cechy przystawania (`BBB`, `BKB`, `KBK`) albo podobieństwa (`KK`) dla iloczynów odcinków.
- **Higiena logiczna:** zawsze pilnuj, by w trakcie przekształceń nie podzielić przypadkiem przez zero ukryte w wyrażeniu z literami (jak $(a - b)$ przy $a = b$).
