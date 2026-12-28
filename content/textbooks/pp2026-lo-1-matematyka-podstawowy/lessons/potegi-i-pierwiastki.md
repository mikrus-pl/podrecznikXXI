---
title: "Potęgi i pierwiastki: od mnożenia do wykładników ułamkowych"
requirements: ["I.1", "I.3", "I.4", "I.5"]
minutes: 45
status: szkic
goals:
  - zrozumiesz, dlaczego $a^0 = 1$, $a^{-n} = \frac{1}{a^n}$ oraz $a^{\frac{m}{n}} = \sqrt[n]{a^m}$ wynikają z chęci zachowania tych samych praw działań,
  - sprawdziwszy znak podstawy, poprawnie obliczysz pierwiastki stopnia parzystego i nieparzystego,
  - zastosujesz prawa działań na potęgach i pierwiastkach do upraszczania wyrażeń i porównywania liczb.
keywords: [potęga, wykładnik ujemny, wykładnik wymierny, pierwiastek stopnia nieparzystego, prawa działań na potęgach]
---

## Dlaczego w ogóle istnieją dziwne wykładniki?

W fizyce, biologii i finansach zwykłe potęgi naturalne szybko przestają wystarczać. Średnicę wirusa zapisuje się z ujemnym wykładnikiem ($10^{-7}\ \text{m}$), a odsetki naliczane za pół roku wymagają wykładnika ułamkowego ($1{,}05^{\frac{1}{2}}$).

Gdy opanujesz wykładniki zerowe, ujemne i **wymierne** (czyli dające się zapisać jako ułamek zwykły $\frac{m}{n}$), zyskasz jeden wspólny język dla potęg i pierwiastków. To odblokowuje logarytmy, zapis naukowy liczb oraz sprawne porównywanie ogromnych wielkości bez kalkulatora.

```recap
title: Zanim zaczniesz – trzy fundamenty tej lekcji
prompt: Jeśli potrzebujesz odświeżyć podstawy potęg, ułamków lub zapisu symbolicznego, otwórz wybraną kartę.
tabs:
  - label: Podstawa, wykładnik i znaki
    text: 'W zapisie $a^n$ liczba $a$ to **podstawa** (co mnożymy), a $n$ to **wykładnik** (ile razy). Pamiętaj o pułapce: $(-2)^2 = 4$, ale $-2^2 = -4$, bo wykładnik działa tylko na to, co stoi bezpośrednio przed nim.'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki
    linkLabel: Wróć do podstaw potęg i pierwiastków
  - label: Kolejność działań i odwrotność
    text: 'Kreska ułamkowa i daszek pierwiastka działają jak ukryte nawiasy. **Odwrotność** liczby $a$ to $\frac{1}{a}$ (zamiana licznika z mianownikiem, bez zmiany znaku).'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc
    linkLabel: Wróć do nawiasów i ułamków
  - label: Symbole we wzorach
    text: 'Znak $\neq$ znaczy „różne od”, a **liczby rzeczywiste** ($\mathbb{R}$) to wszystkie liczby na osi liczbowej. Z kolei **liczby naturalne** to $1, 2, 3, \dots$'
    link: /lekcja/pp2026-lo-1-matematyka-podstawowy/podstawy-znaki-i-wzory
    linkLabel: Otwórz słownik znaków matematycznych
```

W szkole podstawowej potęga $2^4$ była prostym skrótem: **podstawę** $2$ mnożymy przez siebie tyle razy, ile wskazuje **wykładnik** $4$, czyli $2 \cdot 2 \cdot 2 \cdot 2 = 16$. Taka definicja działa dla liczb naturalnych, ale traci sens dla $2^0$, $2^{-3}$ albo $2^{\frac{1}{2}}$ – nie da się pomnożyć liczby przez siebie „minus trzy razy” ani „pół raza”.

Matematycy rozszerzyli definicję w **jedyny możliwy sposób**, który zachowuje najważniejsze prawo mnożenia potęg o tej samej podstawie bez żadnych wyjątków:

$$
a^m \cdot a^n = a^{m + n}
$$

Zobaczmy krok po kroku, jak z tej jednej reguły wynikają wszystkie pozostałe.

## Trzy kroki od wykładnika naturalnego do ułamkowego

Zanim przeczytasz rachunki, zejdź po drabinie potęg dwójki. Każdy szczebel w górę to mnożenie przez $2$, każdy w dół – dzielenie przez $2$. Wykładnik to po prostu numer szczebla.

```scene
model: matematyka/drabina-poteg
title: Drabina potęg – także pod zerem i między szczeblami
caption: Przesuwaj wykładnik co pół szczebla. Klocki pokazują wartość, a dla liczb mniejszych od 1 – jeden klocek w powiększeniu.
height: 520
params: { a: 2, kmin: -3, kmax: 5 }
controls:
  - { id: k, label: Wykładnik, type: slider, min: -3, max: 5, step: 0.5, value: 3 }
  - { id: polowki, label: Pokaż półszczeble, type: toggle }
steps:
  - title: Drabina potęg
    text: 'Stoimy na $2^3 = 8$. Szczebel w dół to $8 : 2 = 4$, szczebel w górę to $8 \cdot 2 = 16$.'
    focus: szczebel
    state: { k: 3, polowki: false }
  - title: Zero nie jest wyjątkiem
    text: 'Schodzimy aż do $2^0$. Ostatni krok to $2 : 2 = 1$, więc $2^0 = 1$ wynika z tej samej zasady co wszystkie inne szczeble.'
    focus: jedynka
    state: { k: 0 }
  - title: Pod zerem – ułamki
    text: 'Dalej dzielimy przez $2$: $2^{-2} = 1 : 2 : 2 = \frac{1}{4}$. Ćwierć klocka – liczba dodatnia, tylko mała.'
    focus: klocki
    state: { k: -2 }
  - title: Pół szczebla
    text: 'Jaki krok, zrobiony dwa razy, daje cały szczebel $\times 2$? Mnożenie przez $\sqrt{2} \approx 1{,}41$. Dlatego $2^{\frac{1}{2}} = \sqrt{2}$.'
    focus: polowka
    state: { k: 0.5, polowki: true }
  - title: Wykładniki się dodają
    text: '$2^{2{,}5} = 2^2 \cdot 2^{\frac{1}{2}} = 4 \cdot 1{,}41 \approx 5{,}66$. Dwa i pół szczebla to dwa całe i jeszcze pół.'
    focus: klocki
    state: { k: 2.5, polowki: true }
parts:
  - id: szczebel
    name: Tu jesteś
    text: 'Numer szczebla to wykładnik. Na szczeblu $k$ stoi liczba $2^k$.'
  - id: w-gore
    name: Szczebel w górę
    text: Mnożenie przez podstawę.
  - id: w-dol
    name: Szczebel w dół
    text: Dzielenie przez podstawę. Tak dochodzimy do $2^0 = 1$ i do wykładników ujemnych.
  - id: jedynka
    name: Szczebel zerowy
    text: '$a^0 = 1$ dla każdej podstawy $a \neq 0$ – zawsze jeden szczebel pod $a^1 = a$.'
  - id: polowka
    name: Półszczebel
    text: 'Pół kroku to mnożenie przez $\sqrt{a}$, bo dwa takie kroki dają $\sqrt{a} \cdot \sqrt{a} = a$.'
  - id: klocki
    name: Klocki
    text: Wartość potęgi. Pod szczeblem zerowym widać jeden klocek w powiększeniu, pocięty na równe części.
```

```steps
title: Skąd się biorą potęgi o wykładniku zerowym, ujemnym i ułamkowym?
steps:
  - icon: 0️⃣
    title: Wykładnik równy zero ($a^0 = 1$)
    text: |
      Spójrz na ciąg malejących potęg dwójki: $2^3 = 8$, $2^2 = 4$, $2^1 = 2$. Przy każdym kroku w dół dzielimy wynik przez $2$. Gdy zejdziemy o jeszcze jeden krok, dzielimy $2$ przez $2$ i otrzymujemy $2^0 = 1$.

      Z prawa dodawania wykładników wynika dokładnie to samo: iloczyn $a^n \cdot a^0$ daje $a^{n + 0}$, czyli z powrotem $a^n$. Jedyną liczbą, przez którą można pomnożyć bez zmiany wyniku, jest $1$, więc $a^0 = 1$ (dla każdego $a \neq 0$).
  - icon: ➖
    title: Wykładnik ujemny ($a^{-n} = \frac{1}{a^n}$)
    text: 'Idźmy dalej w dół w tym samym ciągu i wciąż dzielmy przez $2$: $2^{-1} = \frac{1}{2}$, $2^{-2} = \frac{1}{4}$, $2^{-3} = \frac{1}{8}$. Zauważ kluczową rzecz: minus w wykładniku **nie zmienia znaku liczby na ujemny**, lecz **odwraca liczbę**. Zapis $2^{-3}$ daje dodatnią liczbę $\frac{1}{8}$, a nie $-8$.'
  - icon: ½
    title: Wykładnik ułamkowy ($a^{\frac{1}{n}} = \sqrt[n]{a}$)
    text: |
      Czym musi być $9^{\frac{1}{2}}$, żeby dodawanie wykładników nadal działało? Po pomnożeniu przez siebie wykładniki dają $\frac{1}{2} + \frac{1}{2} = 1$, więc kwadrat tej liczby wynosi $9$.

      Jedyną dodatnią liczbą, której kwadrat to $9$, jest $\sqrt{9} = 3$. Dlatego wykładnik $\frac{1}{2}$ oznacza pierwiastek kwadratowy, $\frac{1}{3}$ – pierwiastek sześcienny, a ogólnie $a^{\frac{m}{n}} = \sqrt[n]{a^m}$ (dla $a > 0$).
done: Teraz te wzory mają pełny sens!
```

```derivation
title: 'Wyprowadzenie – dlaczego $9^{\frac{1}{2}} = \sqrt{9}$?'
task: '9^{\frac{1}{2}} \cdot 9^{\frac{1}{2}}'
idea: '$\sqrt{9}$ to nieujemna liczba, która pomnożona przez samą siebie daje $9$. Sprawdzamy więc, ile wyjdzie, gdy $9^{\frac{1}{2}}$ pomnożymy przez samo siebie – pod warunkiem, że prawo $a^m \cdot a^n = a^{m + n}$ działa także dla ułamków w wykładniku.'
steps:
  - eq: '9^{\frac{1}{2}} \cdot 9^{\frac{1}{2}}'
    op: 'Dodajemy wykładniki przy tej samej podstawie $9$'
    why: 'Dla wykładników naturalnych to zwykłe liczenie czynników: $9^2 \cdot 9^3$ to $2 + 3 = 5$ dziewiątek w jednym iloczynie. Potęgi o wykładniku ułamkowym określamy tak, żeby to prawo nadal działało.'
  - eq: '9^{\frac{1}{2}} \cdot 9^{\frac{1}{2}} = 9^{\frac{1}{2} + \frac{1}{2}}'
    op: 'Dwie połówki dają całość: $\frac{1}{2} + \frac{1}{2} = 1$'
  - eq: '9^{\frac{1}{2}} \cdot 9^{\frac{1}{2}} = 9^1'
    op: 'Pierwsza potęga to sama liczba'
    why: '$9^1$ to iloczyn z jednym tylko czynnikiem $9$, czyli po prostu $9$.'
final: '9^{\frac{1}{2}} \cdot 9^{\frac{1}{2}} = 9'
result: 'Liczba $9^{\frac{1}{2}}$ pomnożona przez samą siebie daje $9$ – a dokładnie o taką liczbę pyta pierwiastek. Potęga o dodatniej podstawie jest dodatnia, więc $9^{\frac{1}{2}} = \sqrt{9} = 3$.'
```

```callout
kind: definicja
title: Zestaw praw działań na potęgach
text: |
  Dla dodatnich podstaw $a, b > 0$ i dowolnych wykładników wymiernych (a także rzeczywistych) $x, y$ obowiązują te same reguły:

  $$
  a^x \cdot a^y = a^{x + y} \qquad \frac{a^x}{a^y} = a^{x - y} \qquad (a^x)^y = a^{x \cdot y}
  $$

  $$
  (a \cdot b)^x = a^x \cdot b^x \qquad \left(\frac{a}{b}\right)^x = \frac{a^x}{b^x}
  $$

  Dzięki zamianie pierwiastków na potęgi o wykładniku ułamkowym możesz liczyć z pierwiastkami dokładnie tak samo jak ze zwykłymi potęgami.
```

## Pierwiastki z liczb ujemnych: kiedy istnieją, a kiedy nie?

W liceum korzystamy z pierwiastków dowolnego **stopnia** $n \ge 2$ – mała liczba $n$ w daszku ($\sqrt[n]{a}$) mówi, która potęga wyniku daje $a$. Kluczowa różnica zależy od tego, czy stopień jest parzysty ($2, 4, 6, \dots$), czy nieparzysty ($3, 5, 7, \dots$):

- **Stopień parzysty** ($\sqrt{a}$, $\sqrt[4]{a}$, $\sqrt[6]{a}$): parzysta potęga każdej liczby rzeczywistej jest **nieujemna** (dodatnia lub równa zero), np. $(-2)^2 = 4$ i $(-2)^4 = 16$. Dlatego w liczbach rzeczywistych **nie istnieje** pierwiastek parzystego stopnia z liczby ujemnej (np. $\sqrt{-9}$). Sam wynik jest zawsze nieujemny: $\sqrt{9} = 3$, nigdy $-3$.

- **Stopień nieparzysty** ($\sqrt[3]{a}$, $\sqrt[5]{a}$): nieparzysta potęga liczby ujemnej jest **ujemna**, bo na przykład $(-2) \cdot (-2) \cdot (-2) = -8$. Dlatego pierwiastek stopnia nieparzystego z liczby ujemnej **istnieje** i jest ujemny:

$$
\sqrt[3]{-8} = -2 \qquad \text{oraz} \qquad \sqrt[5]{-32} = -2
$$

```callout
kind: uwaga
title: Najczęstszy błąd przy pierwiastkowaniu sumy
text: 'Pierwiastek z **iloczynu** (wyniku mnożenia) równa się iloczynowi pierwiastków ($\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}$), ale ta reguła **nie działa dla dodawania ani odejmowania**! Sprawdź na prostym przykładzie: $\sqrt{9 + 16} = \sqrt{25} = 5$, podczas gdy $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$. Zawsze najpierw dodaj lub odejmij liczby pod pierwiastkiem.'
```

## Jak porównywać liczby zapisane potęgami i pierwiastkami?

Gdy chcesz porównać na przykład liczby $4^{30}$ oraz $8^{21}$, nie mnożysz ich na kalkulatorze. Zamiast tego sprowadzasz obie liczby do **wspólnej podstawy** (tutaj $2$) albo do **wspólnego wykładnika**.

```derivation
title: 'Przykład – porównanie potęg o różnych podstawach'
intro: 'Która liczba jest większa: $4^{30}$ czy $8^{21}$?'
idea: 'Potęg o różnych podstawach nie da się porównać na oko. Sprowadzamy obie do wspólnej podstawy $2$ – bo $4 = 2^2$ i $8 = 2^3$ – a wtedy wystarczy policzyć, ile dwójek stoi w każdym iloczynie.'
parts:
  - label: 'a)'
    task: '4^{30}'
    steps:
      - eq: '4^{30} = (2^2)^{30}'
        op: 'Mnożymy wykładniki: $2 \cdot 30 = 60$'
        why: '$4^{30}$ to $30$ czwórek pomnożonych przez siebie, a każda czwórka to dwie dwójki – razem $30 \cdot 2 = 60$ dwójek. Stąd prawo potęgi potęgi: $(a^x)^y = a^{x \cdot y}$.'
    final: '4^{30} = 2^{60}'
  - label: 'b)'
    task: '8^{21}'
    steps:
      - eq: '8^{21} = (2^3)^{21}'
        op: 'Mnożymy wykładniki: $3 \cdot 21 = 63$'
        why: 'Każda ósemka to trzy dwójki, a ósemek jest $21$ – razem $21 \cdot 3 = 63$ dwójek w iloczynie.'
    final: '8^{21} = 2^{63}'
  - label: 'Porównanie'
    steps:
      - eq: '2^{63} = 2^{60} \cdot 2^3'
        op: 'Porównujemy wykładniki przy wspólnej podstawie'
        why: '$2^{63}$ ma o trzy dwójki więcej niż $2^{60}$, więc jest od niej $2^3 = 8$ razy większa. Tak jest przy każdej podstawie większej od $1$: większy wykładnik daje większą liczbę.'
      - eq: '2^{60} < 2^{63}'
    final: '4^{30} < 8^{21}'
```

## Ćwiczenia z rozwiązaniem

```reveal
title: 'Zadanie 1: Zamiana na jedną potęgę dwójki'
prompt: |
  Zapisz poniższe wyrażenie w postaci jednej potęgi liczby $2$:

  $$
  \frac{8^2 \cdot \sqrt{2}}{4^{-1}}
  $$
hint: 'Zamień każdą liczbę na potęgę dwójki: $8 = 2^3$, $\sqrt{2} = 2^{\frac{1}{2}}$ oraz $4 = 2^2$.'
idea: 'Gdy wszystko jest potęgą tej samej podstawy, działania na potęgach zamieniają się w działania na wykładnikach: mnożenie potęg – w dodawanie, dzielenie – w odejmowanie, potęga potęgi – w mnożenie. Dlatego najpierw każdą liczbę zapisujemy jako potęgę dwójki.'
steps:
  - eq: '\frac{8^2 \cdot \sqrt{2}}{4^{-1}}'
    op: 'Zapisujemy $8 = 2^3$, $\sqrt{2} = 2^{\frac{1}{2}}$ i $4 = 2^2$'
    why: '$2 \cdot 2 \cdot 2 = 8$ oraz $2 \cdot 2 = 4$. Pierwiastek to potęga o wykładniku $\frac{1}{2}$: $2^{\frac{1}{2}} \cdot 2^{\frac{1}{2}} = 2^1 = 2$ – dokładnie tak jak $\sqrt{2} \cdot \sqrt{2} = 2$.'
  - eq: '\frac{(2^3)^2 \cdot 2^{\frac{1}{2}}}{(2^2)^{-1}}'
    op: 'Potęga potęgi: mnożymy wykładniki'
    why: '$(a^x)^y = a^{x \cdot y}$ – dwie ósemki to razem $2 \cdot 3 = 6$ dwójek w iloczynie. W mianowniku tak samo: $2 \cdot (-1) = -2$.'
  - eq: '\frac{2^6 \cdot 2^{\frac{1}{2}}}{2^{-2}}'
    op: 'W liczniku dodajemy wykładniki: $6 + \frac{1}{2} = \frac{13}{2}$'
    why: 'Przy mnożeniu potęg o tej samej podstawie liczymy, ile razy łącznie dwójka stoi jako czynnik: $a^x \cdot a^y = a^{x + y}$.'
  - eq: '\frac{2^{\frac{13}{2}}}{2^{-2}}'
    op: 'Dzielenie potęg: od wykładnika licznika odejmujemy wykładnik mianownika'
    why: 'Dzielenie skraca wspólne czynniki z góry i z dołu, więc wykładniki odejmujemy: $\frac{a^x}{a^y} = a^{x - y}$.'
  - eq: '2^{\frac{13}{2} - (-2)}'
    op: 'Odjąć $-2$ to dodać $2$'
    why: 'Odjęcie liczby ujemnej to dodanie liczby do niej przeciwnej. Dwójkę zapisujemy jako $\frac{4}{2}$, żeby dodać ułamki o wspólnym mianowniku.'
  - eq: '2^{\frac{13}{2} + \frac{4}{2}}'
final: '\frac{8^2 \cdot \sqrt{2}}{4^{-1}} = 2^{\frac{17}{2}} = 2^{8{,}5}'
```

```reveal
title: 'Zadanie 2: Pierwiastek z liczby ujemnej i potęga ułamkowa'
prompt: |
  Oblicz wartość wyrażenia:

  $$
  \sqrt[3]{-27} + 16^{\frac{3}{4}} - \left(\frac{1}{3}\right)^{-2}
  $$
hint: 'Policz każdy z trzech składników osobno. Pamiętaj, że $16^{\frac{3}{4}} = (\sqrt[4]{16})^3$, co znacznie ułatwia rachunek w pamięci.'
idea: 'Każdy z trzech składników liczymy osobno – każdy wymaga innej reguły – a na końcu łączymy wyniki razem z ich znakami.'
parts:
  - label: 'Pierwszy składnik'
    task: '\sqrt[3]{-27}'
    idea: 'Pierwiastek trzeciego stopnia z $-27$ to liczba, która wzięta trzy razy jako czynnik daje $-27$. Sprawdzamy $-3$.'
    steps:
      - eq: '(-3) \cdot (-3) \cdot (-3) = 9 \cdot (-3) = -27'
        op: 'Odczytujemy pierwiastek'
        why: 'Dwa minusy dają plus, a trzeci znowu zmienia znak na minus. Dlatego pierwiastek stopnia nieparzystego z liczby ujemnej istnieje i jest ujemny – inaczej niż pierwiastek kwadratowy.'
    final: '\sqrt[3]{-27} = -3'
  - label: 'Drugi składnik'
    task: '16^{\frac{3}{4}}'
    idea: 'Mianownik wykładnika to stopień pierwiastka, licznik – potęga. Najpierw pierwiastek, bo wtedy rachunek idzie na małych liczbach.'
    steps:
      - eq: '16^{\frac{3}{4}}'
        op: 'Rozbijamy wykładnik: $\frac{3}{4} = \frac{1}{4} \cdot 3$'
        why: 'Potęga potęgi to mnożenie wykładników, $(a^x)^y = a^{x \cdot y}$ – więc wykładnik, który jest iloczynem, można rozpisać na dwa potęgowania po kolei.'
      - eq: '16^{\frac{3}{4}} = \left(16^{\frac{1}{4}}\right)^3'
        op: '$16^{\frac{1}{4}}$ to pierwiastek czwartego stopnia: $\sqrt[4]{16} = 2$'
        why: '$16^{\frac{1}{4}}$ to liczba, która wzięta $4$ razy jako czynnik daje $16$ – a $2 \cdot 2 \cdot 2 \cdot 2 = 16$. Gdybyśmy najpierw potęgowali, trzeba by liczyć $16^3 = 4\,096$.'
      - eq: '16^{\frac{3}{4}} = 2^3'
    final: '16^{\frac{3}{4}} = 8'
  - label: 'Trzeci składnik'
    task: '\left(\frac{1}{3}\right)^{-2}'
    steps:
      - eq: '\left(\frac{1}{3}\right)^{-2}'
        op: 'Minus w wykładniku odwraca ułamek'
        why: '$a^{-n} = \frac{1}{a^n}$ – ujemny wykładnik oznacza odwrotność, a nie liczbę ujemną. Odwrotnością $\frac{1}{3}$ jest $3$, bo $\frac{1}{3} \cdot 3 = 1$; dwójka w wykładniku zostaje.'
      - eq: '\left(\frac{1}{3}\right)^{-2} = 3^2'
    final: '\left(\frac{1}{3}\right)^{-2} = 9'
  - label: 'Całość'
    task: '\sqrt[3]{-27} + 16^{\frac{3}{4}} - \left(\frac{1}{3}\right)^{-2}'
    steps:
      - eq: '-3 + 8 - 9'
        op: 'Po kolei od lewej: $-3 + 8 = 5$'
        why: 'Wstawiamy wyniki trzech składników razem ze znakami, które przed nimi stały. Dodawanie i odejmowanie wykonujemy w kolejności zapisu.'
      - eq: '5 - 9'
    final: '\sqrt[3]{-27} + 16^{\frac{3}{4}} - \left(\frac{1}{3}\right)^{-2} = -4'
```

## Fiszki i sprawdzenie wiedzy

```flashcards
title: Szybka powtórka wzorów
cards:
  - { front: 'Ile wynosi $a^{-n}$ (dla $a \neq 0$)?', back: '$\frac{1}{a^n}$ – minus w wykładniku odwraca liczbę, a nie czyni jej ujemną.' }
  - { front: 'Jak zapisać $\sqrt[n]{a^m}$ jako potęgę (dla $a > 0$)?', back: '$a^{\frac{m}{n}}$ – stopień pierwiastka zawsze trafia do mianownika wykładnika.' }
  - { front: 'Czy istnieje $\sqrt[3]{-64}$? A czy istnieje $\sqrt[4]{-16}$?', back: '$\sqrt[3]{-64} = -4$ istnieje (stopień nieparzysty). $\sqrt[4]{-16}$ nie istnieje w liczbach rzeczywistych (stopień parzysty).' }
  - { front: 'Co robimy z wykładnikami przy $(a^x)^y$?', back: 'Mnożymy je: $(a^x)^y = a^{x \cdot y}$.' }
```

```quiz
title: Sprawdź się
questions:
  - question: 'Ile wynosi wartość wyrażenia $3^{-2}$?'
    options:
      - text: '$\frac{1}{9}$'
        correct: true
      - text: '$-9$'
        feedback: 'Minus w wykładniku odwraca podstawę, a nie stawia minusa przed liczbą: najpierw zapisujemy $\frac{1}{3^2}$, co daje $\frac{1}{9}$.'
      - text: '$-6$'
  - question: 'Ile wynosi wartość wyrażenia $8^{\frac{2}{3}}$?'
    options:
      - text: '$4$'
        correct: true
      - text: '$16$'
        feedback: 'Najpierw wyciągnij pierwiastek trzeciego stopnia z $8$ (to $2$), a potem podnieś wynik do kwadratu: $2^2 = 4$.'
      - text: '$\frac{16}{3}$'
  - question: 'Która z liczb jest większa: $9^{15}$ czy $27^{11}$?'
    options:
      - text: '$27^{11}$, ponieważ $27^{11} = 3^{33}$, a $9^{15} = 3^{30}$'
        correct: true
      - text: '$9^{15}$, ponieważ wykładnik $15$ jest większy niż $11$'
        feedback: 'Nie można porównywać samych wykładników, gdy podstawy są różne. Sprowadź obie liczby do podstawy $3$.'
      - text: Obie liczby są sobie równe.
  - question: 'Ile wynosi $\sqrt[5]{-1} + \sqrt[3]{-125}$?'
    options:
      - text: '$-6$'
        correct: true
      - text: '$-4$'
        feedback: '$\sqrt[5]{-1} = -1$, a $\sqrt[3]{-125} = -5$. Ich suma to $-1 + (-5) = -6$.'
      - text: To wyrażenie nie ma sensu w liczbach rzeczywistych.
        feedback: Oba pierwiastki mają stopień nieparzysty (5 i 3), więc jak najbardziej istnieją dla liczb ujemnych.
```

## Podsumowanie

- Potęgi o wykładnikach zerowym ($a^0 = 1$), ujemnym ($a^{-n} = \frac{1}{a^n}$) i ułamkowym ($a^{\frac{m}{n}} = \sqrt[n]{a^m}$) zdefiniowano tak, aby prawa działań na potęgach działały bez wyjątków.
- Minus w wykładniku oznacza **odwrotność liczby**, a nie zmianę znaku na ujemny.

- Pierwiastki stopnia **parzystego** istnieją w liczbach rzeczywistych tylko dla liczb nieujemnych; pierwiastki stopnia **nieparzystego** działają też dla liczb ujemnych.
- Zamiana pierwiastków na potęgi o wykładniku ułamkowym oraz sprowadzanie do wspólnej podstawy ułatwia upraszczanie i porównywanie wyrażeń.
