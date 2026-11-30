---
title: "Sztuka uzasadniania: jak krok po kroku napisać bezbłędny dowód algebraiczny, arytmetyczny i geometryczny?"
requirements: ["VI.1"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego nawet kilkadziesiąt udanych przykładów nie dowodzi twierdzenia ogólnego, ale jeden kontrprzykład natychmiast je obala,
  - napiszesz poprawny dowód nierówności przez zwinięcie w kwadrat z właściwym kierunkiem wnioskowania (bez zakładania tezy),
  - przeprowadzisz dowód podzielności, wykorzystując zapis parzystości, rozkład na czynniki oraz własności iloczynu kolejnych liczb całkowitych,
  - uzasadnisz zależności geometryczne za pomocą rachunku kątów i podobieństwa trójkątów oraz wykryjesz ukryte błędy w fałszywych „dowodach”.
keywords: [dowód matematyczny, kontrprzykład, zwinięcie w kwadrat, kierunek wnioskowania, podzielność, podobieństwo trójkątów, fałszywy dowód]
---

## Czterdzieści trafień pod rząd – i spektakularna katastrofa w 41. kroku

W 1772 roku genialny szwajcarski matematyk Leonhard Euler odkrył fascynujący wzór:

$$
W(n) = n^2 + n + 41
$$

Sprawdź, jakie wartości daje ten wzór dla kolejnych liczb naturalnych $n$:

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
steps:
  - label: 'Krok 1 – Podstawienie n = 40'
    eq: 'W(40) = 40^2 + 40 + 41'
    op: 'Wyłączamy $40$ z pierwszych dwóch składników'
    why: 'Zamiast od razu obliczać $40^2$ i dodawać, szukamy wspólnego czynnika, aby szybciej wykryć dzielnik całej liczby.'
  - eq: 'W(40) = 40 \cdot (40 + 1) + 41'
    op: 'Obliczamy sumę w nawiasie ($40 + 1 = 41$)'
    why: 'W nawiasie pojawia się czynnik $41$, identyczny z wyrazem wolnym na końcu sumy.'
  - label: 'Krok 2 – Wyłączenie wspólnego dzielnika 41'
    eq: 'W(40) = 40 \cdot 41 + 41'
    op: 'Wyłączamy $41$ przed nawias'
    why: 'Traktujemy ostatnie $41$ jako $1 \cdot 41$, więc otrzymujemy $(40 + 1) \cdot 41$.'
  - eq: 'W(40) = 41 \cdot 41 = 41^2 = 1\,681'
result: 'Liczba $1\,681 = 41^2$ dzieli się przez $41$ – **nie jest liczbą pierwszą!** Cała „murowana” hipoteza rozsypuje się w drobny mak.'
```

## Głębokie „dlaczego?”: przykład nie dowodzi, kontrprzykład zabija tezę

Na chłopski rozum różnica między **udowodnieniem** a **obaleniem** twierdzenia ogólnego przypomina zdanie: *„Wszystkie łabędzie na świecie są białe”*.

- Jeśli pokażesz sto, a nawet milion białych łabędzi, wciąż nie masz pewności, czy na drugim końcu świata nie pływa jeden czarny. W matematyce liczb jest nieskończenie wiele – sprawdzenie dla $n = 1, 2, 3$ i $100$ **nigdy nie jest dowodem**. Żeby udowodnić twierdzenie dla *wszystkich* liczb, musisz użyć ogólnego rozumowania opartego na symbolach ($a, b, n$), które obejmuje każdy przypadek naraz.
- Żeby natomiast **obalić** fałszywe zdanie „wszystkie łabędzie są białe”, wystarczy wskazać **jednego jedynego czarnego łabędzia** – czyli **kontrprzykład** (tak jak $n = 40$ dla wzoru $n^2 + n + 41$).

```callout
kind: definicja
title: Dowód a kontrprzykład
text: |
  - **Dowód matematyczny** to szczelny łańcuch logicznych kroków prowadzący od przyjętych założeń i znanych twierdzeń do tezy dla **wszystkich** obiektów spełniających założenia.
  - **Kontrprzykład** to **jeden konkretny przypadek**, który spełnia wszystkie założenia zdania, ale łamie jego tezę. Jeden kontrprzykład całkowicie i nieodwołalnie obala zdanie ogólne („dla każdego...”).
```

Dobra wiadomość: w szkolnej matematyce niemal wszystkie dowody korzystają z **czterech powtarzalnych, niezawodnych technik**. Poznaj każdą z nich krok po kroku!

## Technika 1: Dowody nierówności przez zwinięcie w kwadrat

Najpotężniejsze narzędzie w dowodach algebraicznych to prosta, ale potężna prawda o liczbach rzeczywistych:

$$
x^2 \ge 0 \quad \text{oraz} \quad x^2 + y^2 \ge 0 \quad \text{dla dowolnych } x, y \in \mathbb{R}
$$

Twoim celem w dowodzie nierówności jest przekształcenie jej tak, by po jednej stronie pojawił się **kwadrat wyrażenia** (albo **suma kwadratów**), a po drugiej zero.

```callout
kind: uwaga
title: Najważniejsza pułapka – kierunek wnioskowania!
text: |
  Dlaczego w dowodzie **nie wolno** po prostu przepisać tezy, podnieść jej do kwadratu i dojść do prawdy? Spójrz na absurd, gdy zaczniemy od zdania fałszywego:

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

  Jeśli wyjdziesz od tezy $T$ i po drodze użyjesz jednostronnego wnioskowania ($T \implies \text{prawda}$), to niczego nie dowodzisz – bo z fałszu też da się w jedną stronę ($\implies$) wyprowadzić prawdę! Dlatego masz **dwa w 100% bezbłędne sposoby zapisu dowodu nierówności**:
  1. **Sposób kuloodporny ($L - P$):** Zaczynasz wyłącznie od obliczenia różnicy lewej i prawej strony ($L - P$), przekształcasz ją znakami równości aż do kwadratu lub sumy kwadratów i dopiero na końcu stwierdzasz, że $L - P \ge 0$, czyli $L \ge P$. Nigdy nie zakładasz tezy!
  2. **Sposób równoważności ($\iff$):** Przekształcasz tezę wyłącznie **odwracalnymi** ruchami (przenoszenie wyrazów, mnożenie lub dzielenie obu stron przez **znaną liczbę dodatnią** – nigdy przez zero ani wyrażenie o nieznanym znaku!, grupowanie), stawiasz wyraźnie znak $\iff$ i na końcu dopisujesz komentarz: *„Ponieważ przekształcenia były równoważne, a ostatnia nierówność jest prawdziwa dla wszystkich $a, b \in \mathbb{R}$, prawdziwa jest również nierówność wyjściowa”*.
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
intro: 'Zaczynamy wyłącznie od różnicy lewej i prawej strony ($L - P$) – nie zakładamy tezy – i szukamy wzorów skróconego mnożenia $(x - 1)^2 = x^2 - 2x + 1$.'
steps:
  - label: 'Krok 1 – Zapis różnicy stron'
    eq: 'L - P = (a^2 + b^2 + 2) - (2a + 2b)'
    op: 'Opuszczamy nawiasy i porządkujemy wyrazy'
    why: 'Odejmowanie sumy $(2a + 2b)$ zmienia znak obu składników. Zestawiamy obok siebie wyrazy z $a$ oraz osobno wyrazy z $b$.'
  - eq: 'L - P = a^2 - 2a + b^2 - 2b + 2'
    op: 'Rozbijamy liczbę $2$ na $1 + 1$ i grupujemy wyrazy'
    why: 'Każda z par $a^2 - 2a$ oraz $b^2 - 2b$ potrzebuje dokładnie jednej jedynki, aby domknąć pełny kwadrat różnicy.'
  - label: 'Krok 2 – Zwinięcie w sumę kwadratów'
    eq: 'L - P = (a^2 - 2a + 1) + (b^2 - 2b + 1)'
    op: 'Stosujemy wzór $(x - 1)^2 = x^2 - 2x + 1$ do obu nawiasów'
    why: 'Zwijamy oba trójmiany w kwadraty, ponieważ kwadrat dowolnej liczby rzeczywistej jest nieujemny.'
  - eq: 'L - P = (a - 1)^2 + (b - 1)^2'
    op: 'Oceniamy znak otrzymanej sumy kwadratów'
    why: 'Dla dowolnych $a, b \in \mathbb{R}$ zachodzi $(a - 1)^2 \ge 0$ oraz $(b - 1)^2 \ge 0$, a suma dwóch liczb nieujemnych jest zawsze nieujemna.'
  - label: 'Krok 3 – Przejście do tezy'
    eq: 'L - P \ge 0'
    op: 'Przenosimy prawą stronę $P = 2a + 2b$ na prawo'
    why: 'Skoro różnica $L - P$ jest nieujemna, to lewa strona jest większa lub równa prawej.'
  - eq: 'a^2 + b^2 + 2 \ge 2a + 2b'
result: 'Nierówność jest prawdziwa dla wszystkich $a, b \in \mathbb{R}$, co kończy dowód. (Dodatkowy bonus: równość zachodzi wyłącznie wtedy, gdy jednocześnie $a = 1$ oraz $b = 1$.)'
```

## Technika 2: Dowody podzielności (arytmetyczne)

Gdy masz udowodnić, że pewne wyrażenie dzieli się przez liczbę $d$ (np. $2, 3, 4, 6, 8$), sięgnij po trzy niezawodne klocki:

| Narzędzie arytmetyczne | Jak je zapisać? | Co daje w dowodzie? |
|---|---|---|
| Zapis parzystości lub reszty | parzysta: $2k$; nieparzysta: $2k + 1$; reszty z dzielenia przez $3$: $3k, 3k+1, 3k+2$ ($k \in \mathbb{Z}$) | Zamienia słowny warunek („liczba nieparzysta”) na konkretny wzór algebraiczny |
| Wyłączenie dzielnika przed nawias | $d \cdot (\text{liczba całkowita})$ | Bezpośrednio z definicji oznacza podzielność przez $d$ |
| Iloczyn kolejnych liczb całkowitych | $k(k + 1)$ lub $(n - 1)n(n + 1)$ | Iloczyn dwóch kolejnych dzieli się przez $2$; iloczyn trzech kolejnych dzieli się przez $2 \cdot 3 = 6$ |

### Przykład 2 (dowód podzielności): Kwadrat liczby nieparzystej minus 1

**Teza:** Wykaż, że dla każdej liczby całkowitej nieparzystej $n$ liczba $n^2 - 1$ jest podzielna przez $8$.

```derivation
title: 'Przykład 2: Dowód podzielności przez 8 w czterech krokach'
steps:
  - label: 'Krok 1 – Zapis liczby nieparzystej ogólnym wzorem'
    text: 'Ponieważ $n$ jest liczbą całkowitą nieparzystą, istnieje liczba całkowita $k \in \mathbb{Z}$ taka, że:'
    eq: 'n = 2k + 1'
    op: 'Podstawiamy $n = 2k + 1$ do wyrażenia $n^2 - 1$'
    why: 'Zamieniamy słowny warunek („liczba nieparzysta”) na zapis algebraiczny, na którym możemy wykonywać przekształcenia.'
  - label: 'Krok 2 – Podstawienie i rozwinięcie kwadratu'
    eq: 'n^2 - 1 = (2k + 1)^2 - 1'
    op: 'Rozwijamy kwadrat sumy ze wzoru $(a + b)^2 = a^2 + 2ab + b^2$'
    why: 'Rozwinięcie nawiasu pozwoli zredukować jedynkę z końcowym $-1$.'
  - eq: 'n^2 - 1 = (4k^2 + 4k + 1) - 1'
    op: 'Redukujemy wyrazy podobne ($1 - 1 = 0$)'
    why: 'Wyrazy wolne się znoszą i zostają wyłącznie składniki zawierające czynnik $4k$.'
  - eq: 'n^2 - 1 = 4k^2 + 4k'
    op: 'Wyłączamy wspólny czynnik $4k$ przed nawias'
    why: 'Rozkład na czynniki odsłania dzielniki wyrażenia. Na razie widać tylko czwórkę – szukamy jeszcze czynnika $2$, aby uzyskać $8$.'
  - label: 'Krok 3 – Wyłączenie czynnika i odkrycie dwóch kolejnych liczb'
    eq: 'n^2 - 1 = 4k(k + 1)'
    op: 'Korzystamy z parzystości iloczynu dwóch kolejnych liczb: $k(k + 1) = 2m$ ($m \in \mathbb{Z}$)'
    why: 'Liczby $k$ oraz $k + 1$ to dwie kolejne liczby całkowite, więc dokładnie jedna z nich jest parzysta. Bez tego kroku dowód zatrzymałby się na podzielności przez $4$!'
  - label: 'Krok 4 – Postać wskazująca podzielność przez 8'
    eq: 'n^2 - 1 = 4 \cdot 2m = 8m'
result: 'Ponieważ $m \in \mathbb{Z}$, liczba $n^2 - 1 = 8m$ jest podzielna przez $8$ dla każdej liczby całkowitej nieparzystej $n$.'
```

## Technika 3: Dowody geometryczne – kąt, przystawanie, podobieństwo

W dowodzie geometrycznym największy wróg to chaos. Zawsze zaczynaj od **czytelnego rysunku** z zaznaczonymi wszystkimi równymi odcinkami, kątami i prostymi równoległymi. Następnie dopasuj narzędzie do tego, co masz udowodnić:

- Masz udowodnić **równość odcinków albo kątów**? Szukaj **trójkątów przystających** (cechy `BBB`, `BKB`, `KBK`) lub równych kątów (wierzchołkowych, naprzemianległych, wpisanych opartych na tym samym łuku).
- Masz udowodnić **równość iloczynów odcinków** (np. $\lvert PA \rvert \cdot \lvert PB \rvert = \lvert PC \rvert \cdot \lvert PD \rvert$) albo **proporcję**? To prawie zawsze sygnał, by poszukać **trójkątów podobnych** z cechy **kąt–kąt (`KK`)**!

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

**Szkic sytuacji** (łączymy punkt $A$ z $C$ oraz $B$ z $D$, aby utworzyć dwa trójkąty; ponieważ cięciwy przecinają się wewnątrz okręgu, punkty $C$ i $D$ leżą po przeciwnych stronach prostej $AB$, więc na okręgu leżą w kolejności cyklicznej $A, D, B, C$):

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
intro: 'Ponieważ punkt $P$ leży ściśle wewnątrz okręgu, a cięciwy są różne, powstają dwa trójkąty $\triangle PAC$ oraz $\triangle PDB$. Wykażemy ich podobieństwo.'
steps:
  - label: 'Krok 1 – Pierwsza para równych kątów'
    text: 'Kąty przy wierzchołku $P$ są równe jako **kąty wierzchołkowe**:'
    eq: '\lvert \sphericalangle APC \rvert = \lvert \sphericalangle DPB \rvert'
    op: 'Szukamy drugiej pary równych kątów w tych samych trójkątach'
    why: 'Do cechy podobieństwa kąt–kąt (`KK`) wystarczą dwie pary równych kątów.'
  - label: 'Krok 2 – Druga para równych kątów (kąty wpisane)'
    text: 'Kąty $\sphericalangle CAP$ (czyli $\sphericalangle CAB$) oraz $\sphericalangle BDP$ (czyli $\sphericalangle CDB$) są **kątami wpisanymi opartymi na tym samym łuku $BC$**, a ich wierzchołki $A$ i $D$ leżą na tym samym łuku dopełniającym:'
    eq: '\lvert \sphericalangle CAP \rvert = \lvert \sphericalangle BDP \rvert'
    op: 'Stosujemy cechę podobieństwa kąt–kąt (`KK`)'
    why: 'Skoro dwa kąty trójkąta $\triangle PAC$ są równe odpowiednim dwóm kątom trójkąta $\triangle PDB$, trójkąty te są podobne (z odpowiadającymi sobie wierzchołkami: $P \leftrightarrow P$, $A \leftrightarrow D$, $C \leftrightarrow B$).'
  - label: 'Krok 3 – Podobieństwo i proporcja boków'
    eq: '\triangle PAC \sim \triangle PDB'
    op: 'Zapisujemy równość stosunków odpowiednich boków'
    why: 'Wszystkie odcinki mają dodatnią długość (brak zera w mianownikach). Boki leżące naprzeciwko równych kątów są proporcjonalne.'
  - eq: '\frac{\lvert PA \rvert}{\lvert PD \rvert} = \frac{\lvert PC \rvert}{\lvert PB \rvert}'
    op: 'Mnożymy obie strony równania przez $\lvert PD \rvert \cdot \lvert PB \rvert$ (na krzyż)'
    why: 'Eliminujemy mianowniki, aby otrzymać postać iloczynową z tezy zadania.'
  - label: 'Krok 4 – Otrzymanie tezy'
    eq: '\lvert PA \rvert \cdot \lvert PB \rvert = \lvert PC \rvert \cdot \lvert PD \rvert'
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
steps:
  - label: 'Krok 1 – Zapis różnicy lewej i prawej strony'
    eq: 'L - P = x^2 + 4y^2 - 4xy'
    op: 'Porządkujemy składniki według wzoru $(a - b)^2$'
    why: 'Zaczynamy wyłącznie od różnicy $L - P$, aby nie zakładać tezy. Przesuwamy wyraz $-4xy$ do środka, by rozpoznać podwójny iloczyn.'
  - eq: 'L - P = x^2 - 4xy + 4y^2'
    op: 'Zapisujemy ostatni składnik jako kwadrat $(2y)^2$, a środkowy jako podwójny iloczyn'
    why: 'Wyrażenie $4y^2 = (2y)^2$, a wyraz środkowy to dokładnie $-2 \cdot x \cdot (2y)$.'
  - label: 'Krok 2 – Zwinięcie w kwadrat różnicy'
    eq: 'L - P = x^2 - 2 \cdot x \cdot (2y) + (2y)^2'
    op: 'Stosujemy wzór skróconego mnożenia $a^2 - 2ab + b^2 = (a - b)^2$'
    why: 'Dla $a = x$ oraz $b = 2y$ wyrażenie zwija się w pełny kwadrat, którego znak znamy dla wszystkich liczb rzeczywistych.'
  - eq: 'L - P = (x - 2y)^2'
    op: 'Korzystamy z nieujemności kwadratu liczby rzeczywistej'
    why: 'Dla dowolnych $x, y \in \mathbb{R}$ kwadrat liczby rzeczywistej $(x - 2y)$ jest zawsze większy lub równy $0$.'
  - label: 'Krok 3 – Przejście do tezy'
    eq: 'L - P \ge 0'
    op: 'Przenosimy prawą stronę $P = 4xy$ na prawo'
    why: 'Nieujemna różnica $L - P \ge 0$ oznacza bezpośrednio, że $L \ge P$.'
  - eq: 'x^2 + 4y^2 \ge 4xy'
result: 'Nierówność $x^2 + 4y^2 \ge 4xy$ zachodzi dla wszystkich liczb rzeczywistych $x$ i $y$, co kończy dowód.'
```

```reveal
title: 'Zadanie 2: Dowód podzielności przez 6'
prompt: 'Wykaż, że dla każdej liczby całkowitej $n$ liczba $n^3 - n$ jest podzielna przez $6$.'
hint: 'Wyłącz $n$ przed nawias, a potem rozłóż $n^2 - 1$ ze wzoru na różnicę kwadratów! Co rozpoznasz w powstałym iloczynie?'
steps:
  - label: 'Krok 1 – Rozkład wyrażenia na czynniki'
    eq: 'n^3 - n'
    op: 'Wyłączamy wspólny czynnik $n$ przed nawias'
    why: 'W obu składnikach stoi zmienna $n$, więc po jej wyłączeniu odsłania się różnica kwadratów.'
  - eq: 'n(n^2 - 1)'
    op: 'Rozkładamy $n^2 - 1$ ze wzoru $a^2 - b^2 = (a - b)(a + b)$'
    why: 'Ponieważ $1 = 1^2$, nawias rozkłada się na iloczyn $(n - 1)(n + 1)$.'
  - eq: 'n(n - 1)(n + 1)'
    op: 'Ustawiamy czynniki w kolejności rosnącej'
    why: 'Dzięki przemienności mnożenia porządkujemy czynniki od najmniejszego do największego, aby wyraźnie zobaczyć kolejne liczby całkowite.'
  - label: 'Krok 2 – Iloczyn trzech kolejnych liczb całkowitych'
    eq: '(n - 1) \cdot n \cdot (n + 1)'
    note: 'Wśród trzech kolejnych liczb całkowitych co najmniej jedna jest parzysta (podzielna przez $2$) i dokładnie jedna jest podzielna przez $3$.'
    op: 'Łączymy podzielność przez $2$ oraz przez $3$'
    why: 'Liczby $2$ i $3$ są względnie pierwsze (nie mają wspólnych dzielników większych od $1$), więc iloczyn podzielny jednocześnie przez $2$ i przez $3$ dzieli się przez $2 \cdot 3 = 6$.'
result: 'Dla każdej liczby całkowitej $n$ liczba $n^3 - n = (n - 1)n(n + 1)$ jest zawsze podzielna przez $6$.'
```

```reveal
title: 'Zadanie 3: Prawda czy fałsz? Polowanie na kontrprzykład'
prompt: 'Oceń prawdziwość zdania: *„Dla każdej liczby rzeczywistej $a$ zachodzi nierówność $a^2 \ge a$”*. Jeśli zdanie jest prawdziwe – udowodnij je; jeśli fałszywe – wskaż kontrprzykład.'
hint: 'Nie sprawdzaj tylko liczb całkowitych! Sprawdź ułamek dodatni mniejszy od $1$, na przykład $a = \frac{1}{2}$.'
steps:
  - label: 'Krok 1 – Wybór kontrprzykładu'
    text: 'Zdanie jest **fałszywe**. Wybieramy liczbę rzeczywistą z przedziału $(0, 1)$:'
    eq: 'a = \frac{1}{2}'
    op: 'Obliczamy lewą stronę nierówności ($a^2$)'
    why: 'Dla liczb całkowitych nierówność $a^2 \ge a$ działa, ale podnoszenie do kwadratu ułamka dodatniego mniejszego od $1$ zmniejsza jego wartość.'
  - label: 'Krok 2 – Porównanie lewej i prawej strony'
    eq: 'a^2 = \left(\frac{1}{2}\right)^2 = \frac{1}{4}'
    op: 'Sprowadzamy $a = \frac{1}{2}$ do wspólnego mianownika $4$'
    why: 'Jednakowy mianownik pozwala natychmiast porównać $a^2$ i $a$.'
  - eq: 'a = \frac{1}{2} = \frac{2}{4}'
    op: 'Zestawiamy obie strony nierówności'
    why: 'Jeśli choć jeden przykład łamie nierówność $a^2 \ge a$, zdanie ogólne zostaje obalone.'
  - label: 'Krok 3 – Sprzeczność z tezą'
    eq: '\frac{1}{4} < \frac{2}{4}'
    note: 'Czyli dla $a = \frac{1}{2}$ zachodzi $a^2 < a$.'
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
