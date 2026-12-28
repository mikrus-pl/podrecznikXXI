---
title: "Suma, część wspólna i różnica przedziałów na osi liczbowej"
requirements: ["I.6"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego przedziału liczbowego nie da się wypisać po przecinku i jak rysować dwa przedziały na osi metodą dwóch pięter,
  - wyznaczysz sumę oraz część wspólną dowolnych przedziałów, w tym przedziałów nieskończonych i rozłącznych,
  - wyznaczysz różnicę przedziałów i uzasadnisz, dlaczego na granicy odejmowanego zbioru rodzaj nawiasu się odwraca,
  - 'bezbłędnie rozpoznasz przypadki szczególne: zbiór pusty oraz przecięcie jednoelementowe.'
keywords: [przedział liczbowy, oś liczbowa, suma przedziałów, część wspólna przedziałów, różnica przedziałów, przedział otwarty, przedział domknięty, zbiór pusty]
---

## Kiedy Maja i Kuba mogą porozmawiać?

Z zakresem dopuszczalnych wartości spotykasz się codziennie: w kalendarzu przy umawianiu spotkania, w parametrach sprzętu elektronicznego (np. bezpieczna temperatura pracy od $0^\circ\text{C}$ do $40^\circ\text{C}$) albo w filtrze cen w sklepie internetowym. W matematyce taki ciągły fragment osi liczbowej nazywamy **przedziałem liczbowym**.

**Przedział liczbowy** to zbiór wszystkich **liczb rzeczywistych** (czyli wszystkich liczb, które mają swój punkt na osi: całkowitych, ułamków oraz liczb takich jak $\sqrt{2}$ czy $\pi$) leżących między dwiema granicami. Nawias kwadratowy `[` lub `]` oznacza **kraniec domknięty** (granica należy do przedziału), a nawias okrągły `(` lub `)` oznacza **kraniec otwarty** (granica nie należy do przedziału). Opanowanie działań na przedziałach pozwoli Ci później zapisywać rozwiązania nierówności i dziedziny funkcji.

```recap
title: Zanim zaczniesz – szybkie przypomnienie
prompt: Jeśli potrzebujesz odświeżyć zapis przedziałów, oznaczenia zbiorów albo nierówności liniowe, otwórz wybraną zakładkę.
tabs:
  - label: Przedziały na osi liczbowej
    text: 'Przedział przedstawia nieskończenie wiele liczb między dwoma krańcami. Kółko zamalowane oznacza, że kraniec należy do przedziału (nawias kwadratowy), a kółko puste – że nie należy (nawias okrągły).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-i-5
    linkLabel: Wróć do przedziałów na osi liczbowej (klasa I)
  - label: Symbole zbiorów
    text: 'Znak $\in$ oznacza „należy do zbioru”, a $\notin$ – „nie należy do zbioru”. Symbolem $\mathbb{R}$ oznaczamy zbiór wszystkich liczb rzeczywistych, a $\mathbb{Z}$ – zbiór liczb całkowitych.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
    linkLabel: Wróć do słownika języka matematyki (klasa I)
  - label: Nierówności liniowe
    text: 'Rozwiązaniem nierówności liniowej z jedną niewiadomą (np. $2x - 4 \le 6$) jest przedział liczbowy. Przy mnożeniu lub dzieleniu nierówności przez liczbę ujemną jej zwrot się odwraca.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/t-ii-5
    linkLabel: Wróć do nierówności liniowych (klasa I)
```

Zobaczmy, jak te pojęcia działają na przykładzie planowania spotkania:

- **Maja** może rozmawiać od godziny 14:00 do 18:00 włącznie. Jej dostępność zapiszemy jako przedział domknięty $A = [14; 18]$.
- **Kuba** ma wolne od godziny 16:00 włącznie, ale o równej 20:00 zaczyna trening, więc godzina 20:00 już nie należy do jego czasu wolnego. Zapisujemy to jako przedział $B = [16; 20)$.

Z tego jednego przykładu wynikają trzy naturalne pytania:

1. **Kiedy dostępna jest choć jedna z tych osób** (Maja lub Kuba)? Od 14:00 do 20:00 bez samej dwudziestej: $[14; 20)$. To **suma przedziałów**.
2. **Kiedy mogą porozmawiać wspólnie** (Maja i Kuba jednocześnie)? Od 16:00 do 18:00 włącznie: $[16; 18]$. To **część wspólna przedziałów**.
3. **Kiedy wolna jest wyłącznie Maja** (Maja ma czas, ale Kuba jeszcze nie)? Od 14:00 do 16:00 bez samej 16:00, ponieważ o 16:00 Kuba jest już wolny: $[14; 16)$. To **różnica przedziałów**.

Bez jednego wzoru wykonaliśmy wszystkie trzy działania na przedziałach. Teraz przełożymy tę intuicję na niezawodną metodę rysunkową, która zadziała także dla liczb ujemnych i przedziałów nieskończonych.

## Dlaczego oś liczbowa zastępuje wypisywanie liczb?

Gdy pracujesz na małych zbiorach skończonych, takich jak $\{1, 2, 3\}$ i $\{2, 3, 4\}$, możesz po prostu wypisać elementy po przecinku i wskazać te wspólne. W przypadku przedziałów taki sposób jest niemożliwy.

Przedział $[1; 4]$ zawiera **nieskończenie wiele liczb rzeczywistych**. Należą do niego nie tylko liczby całkowite $1, 2, 3, 4$, lecz także $1{,}5$, $\sqrt{2}$, $\pi$ oraz $3{,}999999$. Co więcej, w przedziale otwartym $(1; 4)$ **nie istnieje „największa liczba mniejsza od $4$”**. Jeśli ktoś zaproponuje $3{,}9999$, możesz obliczyć **średnią arytmetyczną** (czyli połowę sumy dwóch liczb, leżącą dokładnie pośrodku między nimi): $\frac{3{,}9999 + 4}{2} = 3{,}99995$. Ta liczba leży jeszcze bliżej czwórki, a nadal jest od niej mniejsza.

Skoro nie da się wypisać elementów przedziału po przecinku, korzystamy z **osi liczbowej** – prostej, na której każdej liczbie rzeczywistej odpowiada dokładnie jeden punkt. Każdy przedział ma na niej wyraźnie zaznaczone krańce:

| zapis przedziału | kółko na lewym końcu | kółko na prawym końcu | które liczby należą? |
|---|---|---|---|
| $(a; b)$ | puste $\circ$ (bez $a$) | puste $\circ$ (bez $b$) | wszystkie $x$ spełniające $a < x < b$ |
| $[a; b]$ | zamalowane $\bullet$ (z $a$) | zamalowane $\bullet$ (z $b$) | wszystkie $x$ spełniające $a \le x \le b$ |
| $[a; b)$ | zamalowane $\bullet$ (z $a$) | puste $\circ$ (bez $b$) | wszystkie $x$ spełniające $a \le x < b$ |
| $(a; b]$ | puste $\circ$ (bez $a$) | zamalowane $\bullet$ (z $b$) | wszystkie $x$ spełniające $a < x \le b$ |
| $(-\infty; a)$ | brak końca (w lewo bez końca) | puste $\circ$ (bez $a$) | wszystkie $x$ spełniające $x < a$ |
| $(-\infty; a]$ | brak końca (w lewo bez końca) | zamalowane $\bullet$ (z $a$) | wszystkie $x$ spełniające $x \le a$ |
| $(a; +\infty)$ | puste $\circ$ (bez $a$) | brak końca (w prawo bez końca) | wszystkie $x$ spełniające $x > a$ |
| $[a; +\infty)$ | zamalowane $\bullet$ (z $a$) | brak końca (w prawo bez końca) | wszystkie $x$ spełniające $x \ge a$ |

```callout
kind: zapamietaj
title: Dlaczego przy nieskończoności nawias jest zawsze otwarty?
text: 'Symbole $-\infty$ oraz $+\infty$ nie są konkretnymi liczbami, do których można dotrzeć i postawić tam zamalowaną kropkę. Oznaczają jedynie kierunek ucieczki bez końca w lewo albo w prawo. Dlatego piszemy wyłącznie $(-\infty; a]$ albo $(a; +\infty)$ – nigdy z nawiasem kwadratowym przy nieskończoności.'
```

## Metoda dwóch pięter: trzy działania na jednym rysunku

Aby nigdy nie pogubić się w kreskowaniu, stosuj prostą zasadę: **zbiór $A$ rysujesz na górnym piętrze nad osią, a zbiór $B$ na dolnym piętrze (lub w innym kierunku kreskowania)**. Dzięki temu jednym spojrzeniem w pionie widzisz, w których miejscach osi znajduje się każde piętro.

```scene
model: matematyka/przedzialy
title: Metoda dwóch pięter
caption: 'Górne piętro – zbiór A, dolne – zbiór B, najniżej wynik działania. Wybierz działanie pod rysunkiem i czytaj oś w pionie; suwakami zmienisz zbiór B.'
height: 420
params: { tryb: dzialania, nawiasy: kwadratowe, lewyA: -3, prawyA: 4, lewyADomkniety: false, prawyADomkniety: true, lewyB: 1, prawyB: 7, lewyBDomkniety: true, prawyBDomkniety: false, dzialanie: brak }
controls:
  - id: dzialanie
    label: Działanie
    type: choice
    value: brak
    options: [{ value: brak, label: tylko piętra }, { value: suma, label: "A ∪ B" }, { value: czesc, label: "A ∩ B" }, { value: roznica, label: "A \\ B" }, { value: roznica-ba, label: "B \\ A" }]
  - { id: lewyB, label: 'Lewy kraniec B', type: slider, min: -8, max: 8, step: 1, value: 1 }
  - { id: prawyB, label: 'Prawy kraniec B', type: slider, min: -8, max: 8, step: 1, value: 7 }
  - { id: lewyBDomkniety, label: 'Lewy kraniec B należy', type: toggle, value: true }
  - { id: prawyBDomkniety, label: 'Prawy kraniec B należy', type: toggle, value: false }
steps:
  - title: Dwa piętra
    text: 'Nad osią $A = (-3; 4]$, pod osią $B = [1; 7)$. Pionowe kreski przez krańce pomagają czytać oba piętra naraz.'
    state: { lewyA: -3, prawyA: 4, lewyADomkniety: false, prawyADomkniety: true, lewyB: 1, prawyB: 7, lewyBDomkniety: true, prawyBDomkniety: false, dzialanie: brak }
  - title: 'Suma – choć jedno piętro'
    text: 'Bierzemy każdy punkt, nad którym albo pod którym coś leży: $A \cup B = (-3; 7)$. Krańce $-3$ i $7$ nie należą do żadnego zbioru.'
    focus: wynik
    state: { lewyA: -3, prawyA: 4, lewyADomkniety: false, prawyADomkniety: true, lewyB: 1, prawyB: 7, lewyBDomkniety: true, prawyBDomkniety: false, dzialanie: suma }
  - title: 'Część wspólna – oba piętra'
    text: 'Tylko tam, gdzie są oba piętra naraz: $A \cap B = [1; 4]$. I $1$, i $4$ należą do obu zbiorów.'
    focus: wynik
    state: { lewyA: -3, prawyA: 4, lewyADomkniety: false, prawyADomkniety: true, lewyB: 1, prawyB: 7, lewyBDomkniety: true, prawyBDomkniety: false, dzialanie: czesc }
  - title: 'Różnica A \ B – usuwanie części wspólnej'
    text: 'Ze zbioru $A$ usuwamy wszystkie liczby należące do $B$. Zostaje $(-3; 1)$ – jedynka odpada, ponieważ należy do $B$.'
    focus: wynik
    state: { lewyA: -3, prawyA: 4, lewyADomkniety: false, prawyADomkniety: true, lewyB: 1, prawyB: 7, lewyBDomkniety: true, prawyBDomkniety: false, dzialanie: roznica }
  - title: 'Kolejność ma znaczenie'
    text: '$B \setminus A = (4; 7)$ – teraz ze zbioru $B$ usuwamy wszystko, co należy do $A$, łącznie z czwórką.'
    focus: wynik
    state: { lewyA: -3, prawyA: 4, lewyADomkniety: false, prawyADomkniety: true, lewyB: 1, prawyB: 7, lewyBDomkniety: true, prawyBDomkniety: false, dzialanie: roznica-ba }
  - title: 'Przypadek 1: kraniec domknięty w B'
    text: '$[-2; 6] \setminus [3; 8]$: trójka należy do $B$, więc zostaje usunięta z wyniku – otrzymujemy $[-2; 3)$.'
    focus: wynik
    state: { lewyA: -2, prawyA: 6, lewyADomkniety: true, prawyADomkniety: true, lewyB: 3, prawyB: 8, lewyBDomkniety: true, prawyBDomkniety: true, dzialanie: roznica }
  - title: 'Przypadek 2: kraniec otwarty w B'
    text: 'Zmieniamy jeden nawias: $B = (3; 8]$. Trójki nie ma w $B$, więc zostaje w wyniku – otrzymujemy $[-2; 3]$. Przełącz „Lewy kraniec B należy” i obserwuj liczbę $3$.'
    focus: wynik
    state: { lewyA: -2, prawyA: 6, lewyADomkniety: true, prawyADomkniety: true, lewyB: 3, prawyB: 8, lewyBDomkniety: false, prawyBDomkniety: true, dzialanie: roznica }
  - title: Wycinanie ze środka
    text: '$[-4; 5] \setminus (0; 2]$ rozpada się na dwa kawałki: zero zostaje (nie należy do $B$), dwójka wypada (należy do $B$) – $[-4; 0] \cup (2; 5]$.'
    focus: wynik
    state: { lewyA: -4, prawyA: 5, lewyADomkniety: true, prawyADomkniety: true, lewyB: 0, prawyB: 2, lewyBDomkniety: false, prawyBDomkniety: true, dzialanie: roznica }
parts:
  - id: pietro-a
    name: Górne piętro – zbiór A
    text: 'Kółko pełne – kraniec należy, puste – nie należy.'
  - id: pietro-b
    name: Dolne piętro – zbiór B
    text: 'Ten sam sposób rysowania, drugi kolor. Krańce obu zbiorów łączą pionowe kreski.'
  - id: wynik
    name: Wynik działania
    text: 'Suma – choć jedno piętro, część wspólna – oba naraz, różnica $A \setminus B$ – piętro $A$ bez tego, co leży w $B$.'
```

```text
  Gorne pietro (zbior A):         o==================*
                                 -3                  4
  Os liczbowa:            -------+-----+-------------+--------+------->
                                -3     1             4        7
  Dolne pietro (zbior B):              *======================o
                                       1                      7

  Legenda:  * = kolko zamalowane (koniec nalezy),  o = kolko puste (koniec nie nalezy)
```

Spójrz na rysunek dla $A = (-3; 4]$ oraz $B = [1; 7)$ i przejdź krok po kroku przez wszystkie trzy działania:

```steps
title: Jak odczytać trzy działania z jednego rysunku?
steps:
  - icon: '1'
    title: 'Suma przedziałów: $A \cup B$'
    text: 'Symbol $\cup$ oznacza połączenie obu zbiorów. Skanujesz oś od lewej do prawej i bierzesz każdy punkt, w którym występuje **przynajmniej jedno piętro** (górne, dolne albo oba). Na rysunku piętra ciągną się bez przerwy od $-3$ do $7$ bez obu krańców, więc $A \cup B = (-3; 7)$.'
  - icon: '2'
    title: 'Część wspólna (iloczyn): $A \cap B$'
    text: 'Symbol $\cap$ oznacza wybór wyłącznie wspólnych elementów. Bierzesz te fragmenty osi, na których występują **oba piętra jednocześnie**. Na rysunku oba piętra nakładają się od $1$ włącznie ($1 \in A$ i $1 \in B$) do $4$ włącznie ($4 \in A$ i $4 \in B$), więc $A \cap B = [1; 4]$.'
  - icon: '3'
    title: 'Różnica przedziałów: $A \setminus B$'
    text: 'Symbol $\setminus$ oznacza usunięcie ze zbioru $A$ wszystkich liczb należących do $B$. Zaczynasz od górnego piętra ($A$) i odrzucasz fragment, pod którym leży dolne piętro ($B$). Z przedziału $(-3; 4]$ usuwamy liczby od $1$ w prawo, więc zostaje $(-3; 1)$ – jedynka odpada, ponieważ należy do $B$.'
  - icon: '4'
    title: 'Uwaga na kolejność: $B \setminus A$'
    text: 'Teraz zaczynasz od dolnego piętra ($B = [1; 7)$) i usuwasz fragment, nad którym leży piętro $A$. Odrzucamy lewą część aż do $4$ włącznie, ponieważ $4 \in A$. Zostaje $(4; 7)$, co pokazuje, że $A \setminus B \neq B \setminus A$.'
done: Z jednego rysunku odczytujesz wszystkie cztery zbiory!
```

```callout
kind: definicja
title: Trzy podstawowe działania na zbiorach (i przedziałach)
text: |
  Dla dowolnych zbiorów $A$ i $B$:
  - **Suma** $A \cup B$ to zbiór wszystkich liczb, które należą do $A$ **lub** do $B$ (czyli do co najmniej jednego z nich).
  - **Część wspólna**, zwana też **iloczynem zbiorów** $A \cap B$, to zbiór wszystkich liczb, które należą do $A$ **i jednocześnie** do $B$. Uwaga: iloczyn zbiorów nie oznacza mnożenia liczb, tylko wybór ich wspólnych elementów.
  - **Różnica** $A \setminus B$ to zbiór wszystkich liczb, które należą do $A$, **ale nie należą** do $B$.
```

## Największa pułapka: dlaczego przy różnicy nawias się odwraca?

Tu powstaje większość błędów na sprawdzianach i maturze. Gdy obliczasz $A \setminus B$, na granicy odejmowanego przedziału $B$ **nawias domknięty zamienia się w otwarty, a otwarty w domknięty**. Nie musisz uczyć się tej zasady na pamięć – wystarczy zrozumieć, co dzieje się z jedną liczbą graniczną.

Wykonaj **test jednej liczby granicznej**: sprawdź, czy punkt na granicy cięcia należy do $A$ oraz czy należy do $B$.

### Przypadek 1: Odejmujesz przedział z końcem domkniętym

```derivation
title: 'Różnica przedziałów – przypadek 1 (koniec domknięty w $B$)'
intro: 'Wyznaczamy różnicę $A \setminus B$ dla przedziałów $A = [-2; 6]$ oraz $B = [3; 8]$, stosując test liczby granicznej $3$.'
task: '[-2; 6] \setminus [3; 8]'
idea: 'Różnica $A \setminus B$ zawiera liczby należące do $A$, których nie ma w $B$. Ze zbioru $A$ usuwamy wszystkie liczby od $3$ w prawo, a los samej liczby $3$ rozstrzyga nawias w $B$.'
steps:
  - eq: '3 \in [-2; 6] \quad \text{oraz} \quad 3 \in [3; 8]'
    note: 'Trójka leży w zbiorze $A$, a jednocześnie należy do odejmowanego zbioru $B$ (nawias kwadratowy).'
    op: 'Usuwamy liczbę $3$ – przy niej nawias otwarty'
    why: 'Do różnicy wchodzą wyłącznie te liczby z $A$, których nie ma w $B$. Trójka należy do $B$, więc zostaje usunięta. Wynik dochodzi dowolnie blisko trójki, ale jej nie zawiera – to właśnie oznacza nawias okrągły.'
final: '[-2; 6] \setminus [3; 8] = [-2; 3)'
result: 'Koniec domknięty w odejmowanym zbiorze $B$ zamienia się w otwarty: $A \setminus B = [-2; 3)$.'
```

### Przypadek 2: Odejmujesz przedział z końcem otwartym

Zmieńmy w zbiorze $B$ tylko jeden nawias. Niech $A = [-2; 6]$, ale teraz $B = (3; 8]$.

```derivation
title: 'Różnica przedziałów – przypadek 2 (koniec otwarty w $B$)'
intro: 'Wyznaczamy różnicę $A \setminus B$ dla przedziałów $A = [-2; 6]$ oraz $B = (3; 8]$.'
task: '[-2; 6] \setminus (3; 8]'
idea: 'W zbiorze $B$ zmienił się tylko nawias przy liczbie $3$. Znowu usuwamy z $A$ wszystko, co należy do $B$, i sprawdzamy los samej trójki.'
steps:
  - eq: '3 \in [-2; 6] \quad \text{oraz} \quad 3 \notin (3; 8]'
    note: 'W $B = (3; 8]$ przy trójce stoi nawias otwarty, więc trójka nie należy do $B$.'
    op: 'Zostawiamy liczbę $3$ – przy niej nawias domknięty'
    why: 'Skoro trójki nie ma w zbiorze $B$, odejmowanie zbioru $B$ nie może jej usunąć. Znikają wszystkie liczby większe od trójki ($3{,}0001$, $3{,}5$, $4$ itd.), ale sama liczba $3$ zostaje w wyniku.'
final: '[-2; 6] \setminus (3; 8] = [-2; 3]'
result: 'Koniec otwarty w odejmowanym zbiorze $B$ zamienia się w domknięty: $A \setminus B = [-2; 3]$.'
```

```callout
kind: uwaga
title: Sprawdź też, czy liczba w ogóle była w A!
text: 'Odwrócenie nawiasu z $B$ dotyczy wyłącznie punktu, który najpierw należał do $A$. W różnicy $(-2; 6) \setminus (-5; -2)$ liczba $-2$ ma w $B$ nawias otwarty, ale i tak nie należy do $A$. Nie może więc pojawić się w wyniku – dostajemy nadal $(-2; 6)$, ponieważ w $A \setminus B$ mogą zostać wyłącznie elementy obecne w $A$.'
```

## Przypadki szczególne, które warto zobaczyć na osi

Nie każde dwa przedziały ładnie na siebie nachodzą. Oto trzy sytuacje, które bardzo często pojawiają się w zadaniach.

### 1. Przecięcie w jednym punkcie i „dziura” na osi

Rozważ przedziały $A = (-\infty; 3]$ oraz $B = [3; +\infty)$.

```text
  Gorne pietro A:  <======================*
                                          3
  Os liczbowa:     -----------------------+----------------------->
                                          3
  Dolne pietro B:                         *======================>
```

- **Suma** $A \cup B = \mathbb{R}$ (czyli cały przedział $(-\infty; +\infty)$) – oba piętra pokrywają całą oś bez żadnej przerwy.
- **Część wspólna** $A \cap B = \{3\}$ – jedyną wspólną liczbą jest $3$. Uwaga na zapis: pojedynczy element zapisujemy w **klamrach** $\{3\}$, a nie jako przedział $[3; 3]$.
- **Różnica** $A \setminus B = (-\infty; 3)$ – trójka należy do $B$, więc zostaje wycięta.

A co się zmieni, jeśli otworzymy trójkę w $A$, czyli weźmiemy $C = (-\infty; 3)$ oraz $B = [3; +\infty)$?
- $C \cup B = \mathbb{R}$ – w $C$ nie ma trójki, ale w $B$ już jest, więc suma nadal pokrywa całą oś.
- $C \cap B = \emptyset$ – nie ma ani jednej wspólnej liczby. Symbol $\emptyset$ oznacza **zbiór pusty**, czyli zbiór niezawierający żadnego elementu (nie jest to liczba $0$).
- Gdy oba przedziały są otwarte przy trójce, $(-\infty; 3) \cup (3; +\infty)$, trójka nie należy do żadnego z nich. Na osi zostaje pojedynczy brakujący punkt, co zapisujemy jako $\mathbb{R} \setminus \{3\}$.

### 2. Przedziały rozłączne (zero wspólnych punktów)

**Przedziały rozłączne** to takie dwa przedziały, które nie mają ani jednej wspólnej liczby. Rozważmy $A = [-5; -1)$ oraz $B = (2; 6]$.

```text
  A:     *=============o
        -5            -1
  Os: ---+-------------+-----------+-------------+--->
        -5            -1           2             6
  B:                               o=============*
```

- **Suma** $A \cup B = [-5; -1) \cup (2; 6]$ – nie wolno skleić tego w jeden przedział $[-5; 6]$, bo pomiędzy $-1$ a $2$ leżą liczby (np. $0$ czy $1$), których nie ma w żadnym ze zbiorów!
- **Część wspólna** $A \cap B = \emptyset$.
- **Różnica** $A \setminus B = [-5; -1)$ – skoro $B$ w żaden sposób nie dotyka $A$, wycinanie $B$ z $A$ niczego nie usuwa.

### 3. Wycinanie kawałka ze środka

Niech $A = [-4; 5]$ oraz $B = (0; 2]$. Tutaj cały przedział $B$ mieści się wewnątrz $A$:

- $A \cup B = [-4; 5]$ (mniejszy zbiór chowa się całkowicie w większym).
- $A \cap B = (0; 2]$ (część wspólna to ten mniejszy zbiór).
Zatem $B \setminus A = \emptyset$ (cały zbiór $B$ leży wewnątrz $A$, więc $A$ wycina go bez reszty). Natomiast $A \setminus B$ rozpada się na **dwa osobne kawałki**:

```derivation
title: 'Przykład – wycinanie przedziału ze środka'
intro: 'Sprawdzamy osobno oba końce cięcia dla $A = [-4; 5]$ i $B = (0; 2]$.'
idea: 'Przedział $B$ leży w środku $A$, więc cięcie dzieli $A$ na dwa kawałki – lewy i prawy. Każdy koniec cięcia sprawdzamy osobno: liczba zostaje, jeśli należy do $A$, a nie należy do $B$.'
parts:
  - label: 'Lewy koniec cięcia: $x = 0$'
    steps:
      - eq: '0 \in [-4; 5] \quad \text{oraz} \quad 0 \notin (0; 2]'
        op: 'Zero zostaje – lewy kawałek kończy się nawiasem domkniętym'
        why: 'Zero należy do $A$, a do odejmowanego zbioru $B$ nie (nawias okrągły), więc zostaje w wyniku.'
    final: '[-4; 0]'
  - label: 'Prawy koniec cięcia: $x = 2$'
    steps:
      - eq: '2 \in [-4; 5] \quad \text{oraz} \quad 2 \in (0; 2]'
        op: 'Dwójka wypada – prawy kawałek zaczyna się nawiasem otwartym'
        why: 'Dwójka należy do odejmowanego zbioru $B$ (nawias kwadratowy), więc zostaje usunięta. Prawy kawałek zaczyna się tuż za nią i biegnie do $5$ włącznie.'
    final: '(2; 5]'
result: 'Wynik to suma obu kawałków: $[-4; 5] \setminus (0; 2] = [-4; 0] \cup (2; 5]$. Na jednym przykładzie zadziałały oba przypadki odwracania nawiasu: w $0$ nawias się zamknął, a w $2$ otworzył.'
```

## Poćwicz samodzielnie

Zanim zajrzysz do rozwiązania, naszkicuj na kartce oś liczbową z dwoma piętrami i sprawdź każdy kraniec osobno.

```reveal
title: 'Zadanie 1: Cztery działania na jednej parze przedziałów'
prompt: 'Dane są przedziały $A = (-4; 2]$ oraz $B = (-1; 5)$. Wyznacz $A \cup B$, $A \cap B$, $A \setminus B$ oraz $B \setminus A$.'
hint: 'Zaznacz punkty $-4, -1, 2, 5$ w kolejności rosnącej na osi. Przy różnicy $A \setminus B$ sprawdź, czy liczba $-1$ należy do $B$, a przy $B \setminus A$ sprawdź, czy liczba $2$ należy do $A$.'
idea: 'Zaznaczamy przedziały na osi jako dwa piętra: $A$ od $-4$ do $2$, $B$ od $-1$ do $5$. Suma to liczby na **co najmniej jednym** piętrze, część wspólna – na **obu** naraz, różnica – na pierwszym, ale **nie** na drugim. Przy każdym końcu sprawdzamy nawias.'
parts:
  - label: '$A \cup B$'
    steps:
      - eq: 'A = (-4; 2], \quad B = (-1; 5)'
        op: 'Łączymy piętra'
        why: 'Piętra zachodzą na siebie między $-1$ a $2$, więc razem pokrywają oś bez przerwy od $-4$ do $5$. Skrajne końce: $-4$ nie należy do $A$, a $5$ nie należy do $B$ – oba nawiasy okrągłe.'
    final: 'A \cup B = (-4; 5)'
  - label: '$A \cap B$'
    steps:
      - eq: 'A = (-4; 2], \quad B = (-1; 5)'
        op: 'Bierzemy fragment wspólny obu pięter'
        why: 'Oba piętra nakładają się od $-1$ do $2$. Liczba $-1$ nie należy do $B$ (nawias okrągły), więc nie leży na obu piętrach; liczba $2$ należy i do $A$, i do $B$ – nawias domknięty.'
    final: 'A \cap B = (-1; 2]'
  - label: '$A \setminus B$'
    steps:
      - eq: '-1 \in (-4; 2] \quad \text{oraz} \quad -1 \notin (-1; 5)'
        op: 'Z $A$ odcinamy wszystko większe od $-1$'
        why: 'Liczby z $A$ większe od $-1$ należą do $B$, więc wypadają. Sama liczba $-1$ jest w $A$, a w $B$ jej nie ma – zostaje z nawiasem domkniętym.'
    final: 'A \setminus B = (-4; -1]'
  - label: '$B \setminus A$'
    steps:
      - eq: '2 \in (-4; 2] \quad \text{oraz} \quad 2 \in (-1; 5)'
        op: 'Z $B$ odcinamy wszystko do $2$ włącznie'
        why: 'Liczby z $B$ nie większe od $2$ należą do $A$, więc wypadają – razem z samą dwójką, bo ona też jest w $A$. Zostaje fragment tuż za $2$, z nawiasem okrągłym.'
    final: 'B \setminus A = (2; 5)'
```

```reveal
title: 'Zadanie 2: Przedziały nieskończone'
prompt: 'Dane są przedziały $A = (-\infty; 5)$ oraz $B = [1; +\infty)$. Wyznacz $A \cap B$, $A \cup B$, $A \setminus B$ oraz $B \setminus A$.'
hint: 'Górne piętro idzie od $-\infty$ do pustego kółka w $5$, a dolne od zamalowanego kółka w $1$ w prawo do $+\infty$.'
idea: 'Piętro $A$ biegnie od $-\infty$ do pustego kółka w $5$, piętro $B$ – od zamalowanego kółka w $1$ do $+\infty$. Część wspólna – liczby na obu piętrach, suma – na co najmniej jednym, różnica – na pierwszym, ale nie na drugim. Przy nieskończoności nawias jest zawsze okrągły.'
parts:
  - label: '$A \cap B$'
    steps:
      - eq: 'A = (-\infty; 5), \quad B = [1; +\infty)'
        op: 'Bierzemy fragment wspólny obu pięter'
        why: 'Piętra pokrywają się między $1$ a $5$. Liczba $1$ należy do obu przedziałów (nawias domknięty w $B$), natomiast $5$ nie należy do $A$ – nawias okrągły.'
    final: 'A \cap B = [1; 5)'
  - label: '$A \cup B$'
    steps:
      - eq: 'A = (-\infty; 5), \quad B = [1; +\infty)'
        op: 'Łączymy piętra'
        why: '$A$ biegnie bez końca w lewo, $B$ bez końca w prawo, a między $1$ a $5$ zachodzą na siebie. Nawet liczba $5$, której nie ma w $A$, należy do $B$ – przykryta jest cała oś.'
    final: 'A \cup B = \mathbb{R}'
  - label: '$A \setminus B$'
    steps:
      - eq: '1 \in (-\infty; 5) \quad \text{oraz} \quad 1 \in [1; +\infty)'
        op: 'Z $A$ usuwamy wszystkie liczby od $1$ w prawo'
        why: 'Jedynka należy do $B$, więc zostaje usunięta – wynik kończy się tuż przed nią, z nawiasem okrągłym.'
    final: 'A \setminus B = (-\infty; 1)'
  - label: '$B \setminus A$'
    steps:
      - eq: '5 \notin (-\infty; 5) \quad \text{oraz} \quad 5 \in [1; +\infty)'
        op: 'Z $B$ odcinamy wszystkie liczby mniejsze od $5$'
        why: 'Liczby z $B$ mniejsze od $5$ należą do $A$, więc wypadają. Sama piątka jest w $B$, a w $A$ jej nie ma – zostaje z nawiasem domkniętym.'
    final: 'B \setminus A = [5; +\infty)'
```

```reveal
title: 'Zadanie 3: Wycinanie środka i zliczanie liczb całkowitych'
prompt: 'Dla przedziałów $A = [-3; 6]$ oraz $B = [-1; 2)$ wyznacz różnicę $A \setminus B$, a następnie wypisz wszystkie liczby całkowite należące do zbioru $A \setminus B$.'
hint: 'Wycinasz środek z przedziału $A$, więc wynik będzie sumą dwóch przedziałów. Sprawdź osobno końce $-1$ i $2$.'
idea: 'Przedział $B$ leży wewnątrz $A$, więc cięcie dzieli $A$ na dwa kawałki. Każdy koniec cięcia sprawdzamy osobno, a na koniec wypisujemy liczby całkowite z obu kawałków.'
parts:
  - label: 'Lewy koniec cięcia: $x = -1$'
    steps:
      - eq: '-1 \in [-3; 6] \quad \text{oraz} \quad -1 \in [-1; 2)'
        op: 'Minus jeden wypada – lewy kawałek kończy się nawiasem otwartym'
        why: 'Liczba $-1$ należy do odejmowanego zbioru $B$ (nawias kwadratowy), więc zostaje usunięta z wyniku.'
    final: '[-3; -1)'
  - label: 'Prawy koniec cięcia: $x = 2$'
    steps:
      - eq: '2 \in [-3; 6] \quad \text{oraz} \quad 2 \notin [-1; 2)'
        op: 'Dwójka zostaje – prawy kawałek zaczyna się nawiasem domkniętym'
        why: 'Liczba $2$ nie należy do $B$ (nawias okrągły), więc zostaje w wyniku.'
    final: '[2; 6]'
  - label: 'Liczby całkowite w $A \setminus B$'
    steps:
      - eq: 'A \setminus B = [-3; -1) \cup [2; 6]'
        op: 'Wypisujemy liczby całkowite ($\mathbb{Z}$) z obu kawałków'
        why: 'Liczby całkowite to liczby bez części ułamkowej ($\dots, -2, -1, 0, 1, 2, \dots$). Z $[-3; -1)$ bierzemy $-3$ i $-2$ (bez $-1$), a z $[2; 6]$ bierzemy $2, 3, 4, 5, 6$.'
    final: '(A \setminus B) \cap \mathbb{Z} = \{-3, -2, 2, 3, 4, 5, 6\}'
result: 'Różnica wynosi $A \setminus B = [-3; -1) \cup [2; 6]$. Należy do niej dokładnie $7$ liczb całkowitych: $-3, -2, 2, 3, 4, 5, 6$.'
```

```match
title: 'Dopasuj działanie na przedziałach do jego wyniku'
pairs:
  - { left: '$(-2; 5] \cap [5; 9)$', right: '$\{5\}$' }
  - { left: '$(-2; 5) \cap [5; 9)$', right: '$\emptyset$' }
  - { left: '$[1; 6] \setminus [4; 8]$', right: '$[1; 4)$' }
  - { left: '$[1; 6] \setminus (4; 8]$', right: '$[1; 4]$' }
  - { left: '$(-\infty; 2) \cup [2; +\infty)$', right: '$\mathbb{R}$' }
```

## Sprawdź się

```quiz
title: Sprawdź się
questions:
  - question: 'Dlaczego wynik różnicy $[0; 10] \setminus (4; 12]$ ma przy czwórce nawias domknięty, czyli $[0; 4]$?'
    options:
      - text: 'Bo w pierwszym zbiorze oba nawiasy są kwadratowe, więc wynik zawsze ma nawiasy kwadratowe.'
        feedback: 'To nieprawda – w różnicy $[0; 10] \setminus [4; 12]$ oba wyjściowe zbiory mają nawiasy kwadratowe, a mimo to wynik to $[0; 4)$!'
      - text: 'Bo liczba $4$ należy do $[0; 10]$, a nie należy do wycinanego zbioru $(4; 12]$, więc nie zostaje usunięta.'
        correct: true
      - text: 'Bo przy odejmowaniu przedziałów zawsze zamieniamy dowolny nawias na domknięty.'
        feedback: 'Wręcz przeciwnie – rodzaj nawiasu się odwraca: z otwartego w $B$ robi się domknięty, a z domkniętego w $B$ robi się otwarty.'
      - text: 'Bo liczba $4$ należy do obu przedziałów jednocześnie.'
        feedback: 'Gdyby $4$ należała do obu przedziałów, to przy odejmowaniu zbioru $B$ musiałaby zniknąć!'
    explanation: 'W różnicy $A \setminus B$ zostają dokładnie te liczby, które są w $A$, a nie ma ich w $B$. Ponieważ $4 \in [0; 10]$ oraz $4 \notin (4; 12]$, czwórka zostaje w wyniku.'
  - question: 'Dane są przedziały $A = (-3; 5)$ i $B = [2; 8]$. Wyznacz część wspólną $A \cap B$.'
    options:
      - text: '$(2; 5]$'
        feedback: 'Sprawdź oba końce: $2$ należy do obu przedziałów (domknięte), a $5$ nie należy do $A$ (otwarte).'
      - text: '$(-3; 8]$'
        feedback: 'To jest suma $A \cup B$, a pytanie dotyczy części wspólnej $A \cap B$.'
      - text: '$[2; 5)$'
        correct: true
      - text: '$[2; 5]$'
        feedback: 'Liczba $5$ nie należy do $A = (-3; 5)$, więc nie może należeć do części wspólnej.'
    explanation: 'Oba przedziały pokrywają się między $2$ a $5$. Liczba $2$ należy do $A$ i do $B$, natomiast $5 \notin A$, stąd $A \cap B = [2; 5)$.'
  - question: 'Dla przedziałów $A = [-4; 3]$ i $B = [-1; 6)$ wyznacz różnicę $B \setminus A$.'
    options:
      - text: '$[-4; -1)$'
        feedback: 'Uwaga na kolejność! $[-4; -1)$ to różnica $A \setminus B$, a my szukamy $B \setminus A$.'
      - text: '$[3; 6)$'
        feedback: 'Liczba $3$ należy do wycinanego zbioru $A = [-4; 3]$, więc zostaje usunięta z $B$.'
      - text: '$(3; 6]$'
        feedback: 'Liczba $6$ od początku nie należała do $B = [-1; 6)$, więc nie może pojawić się w $B \setminus A$.'
      - text: '$(3; 6)$'
        correct: true
    explanation: 'Zaczynamy od $B = [-1; 6)$ i usuwamy część wspólną z $A$, czyli $[-1; 3]$. Ponieważ $3 \in A$, trójka wypada, a $6 \notin B$, więc otrzymujemy $(3; 6)$.'
  - question: 'Ile liczb całkowitych należy do zbioru $(-\infty; 3] \cap (-2; +\infty)$?'
    options:
      - text: '$5$'
        correct: true
      - text: '$6$'
        feedback: 'Zwróć uwagę na nawias przy $-2$: przedział $(-2; +\infty)$ jest otwarty, więc $-2$ nie należy do części wspólnej.'
      - text: '$4$'
        feedback: 'Nie zgub zera ani trójki! Część wspólna to $(-2; 3]$, więc zawiera $-1, 0, 1, 2, 3$.'
      - text: 'nieskończenie wiele'
        feedback: 'Nieskończenie wiele liczb całkowitych należałoby do sumy tych przedziałów, ale ich część wspólna jest ograniczona z obu stron.'
    explanation: 'Część wspólna to przedział $(-2; 3]$. Należą do niego liczby całkowite: $-1, 0, 1, 2, 3$, czyli dokładnie $5$ liczb.'
```

## Podsumowanie

- Przedział to nieskończony zbiór liczb, dlatego najpewniejszym narzędziem do działań na przedziałach jest **oś liczbowa z dwoma piętrami** (górnym dla $A$ i dolnym dla $B$) oraz wyraźnymi kółkami zamalowanymi i pustymi.
- **Suma** $A \cup B$ to miejsca, gdzie jest przynajmniej jedno piętro; **część wspólna** $A \cap B$ to miejsca, gdzie są oba piętra naraz; **różnica** $A \setminus B$ to kawałek piętra $A$ pozbawiony wszystkiego, co należy do $B$.
- Na granicy wycinanego zbioru $B$ w różnicy $A \setminus B$ zawsze zrób **test jednej liczby**: jeśli należała do $B$, znika (nawias otwarty); jeśli była w $A$, a nie było jej w $B$, zostaje (nawias domknięty).
- Kolejność w różnicy ma kluczowe znaczenie ($A \setminus B \neq B \setminus A$), a przy nieskończonościach $-\infty$ i $+\infty$ nawias jest zawsze otwarty.
- Przecięcie dwóch przedziałów może dać zbiór pusty $\emptyset$ (przedziały rozłączne) albo zbiór jednoelementowy zapisywany w klamrach, np. $\{3\}$.
