---
title: "Potęgi i pierwiastki: od mnożenia do wykładników ułamkowych"
requirements: ["I.1", "I.2"]
minutes: 45
status: szkic
goals:
  - zrozumiesz, dlaczego $a^0 = 1$, $a^{-n} = \frac{1}{a^n}$ oraz $a^{\frac{m}{n}} = \sqrt[n]{a^m}$ wynikają z chęci zachowania tych samych praw działań,
  - sprawdziwszy znak podstawy, poprawnie obliczysz pierwiastki stopnia parzystego i nieparzystego,
  - zastosujesz prawa działań na potęgach i pierwiastkach do upraszczania wyrażeń i porównywania liczb.
keywords: [potęga, wykładnik ujemny, wykładnik wymierny, pierwiastek stopnia nieparzystego, prawa działań na potęgach]
---

## Dlaczego w ogóle istnieją dziwne wykładniki?

```callout
kind: wskazowka
title: Chcesz na minutę odświeżyć podstawy?
text: 'Jeśli czujesz, że nawiasy, znaki typu $(-2)^2$ kontra $-2^2$, ułamki albo samo znaczenie potęg i pierwiastków zdążyły wyparować z głowy – nie musisz udawać, że pamiętasz. Zajrzyj najpierw na chwilę do lekcji [Potęgi, pierwiastki i łączenie wszystkiego w jednym wzorze](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-potegi-i-pierwiastki) lub [Nawiasy, kolejność działań i ułamki bez paniki](/lekcja/pp2027-lo-1-matematyka-podstawowy/podstawy-nawiasy-i-kolejnosc). W każdej chwili możesz też najechać na podkreślone kropkami pojęcie w tekście, żeby zobaczyć jego krótką definicję.'
```

W szkole podstawowej potęga $2^4$ oznaczała prosty skrót: pomnóż przez siebie cztery dwójki, czyli $2 \cdot 2 \cdot 2 \cdot 2 = 16$. Taka definicja działa świetnie dla liczb naturalnych, ale przestaje cokolwiek znaczyć, gdy w wykładniku pojawia się zero ($2^0$), liczba ujemna ($2^{-3}$) albo ułamek ($2^{\frac{1}{2}}$). Przecież nie da się „pomnożyć liczby przez siebie minus trzy razy” albo „pół raza”.

Matematycy nie wymyślili tych wzorów po to, żeby utrudnić życie uczniom. Ustalili je w **jedyny możliwy sposób**, który sprawia, że najważniejsze prawo mnożenia potęg o tej samej podstawie działa zawsze bez żadnych wyjątków:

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
    text: 'Spójrz na ciąg malejących potęg dwójki: $2^3 = 8$, $2^2 = 4$, $2^1 = 2$. Przy każdym kroku w dół dzielimy wynik przez $2$. Gdy zejdziemy o jeszcze jeden krok, otrzymamy $2^0 = \frac{2}{2} = 1$. Z prawa dodawania wykładników wynika dokładnie to samo: skoro $a^n \cdot a^0 = a^{n + 0} = a^n$, to liczba $a^0$ musi być równa $1$ (dla każdego $a \neq 0$).'
  - icon: ➖
    title: Wykładnik ujemny ($a^{-n} = \frac{1}{a^n}$)
    text: 'Idźmy dalej w dół w tym samym ciągu i wciąż dzielmy przez $2$: $2^{-1} = \frac{1}{2}$, $2^{-2} = \frac{1}{4}$, $2^{-3} = \frac{1}{8}$. Zauważ kluczową rzecz: minus w wykładniku **nie zmienia znaku liczby na ujemny**, lecz **odwraca liczbę**. Zapis $2^{-3}$ daje dodatnią liczbę $\frac{1}{8}$, a nie $-8$.'
  - icon: ½
    title: Wykładnik ułamkowy ($a^{\frac{1}{n}} = \sqrt[n]{a}$)
    text: 'Czym musi być liczba $9^{\frac{1}{2}}$, skoro chcemy zachować dodawanie wykładników? Pomnóżmy ją przez samą siebie: $9^{\frac{1}{2}} \cdot 9^{\frac{1}{2}} = 9^{\frac{1}{2} + \frac{1}{2}} = 9^1 = 9$. Jedyną dodatnią liczbą, która podniesiona do kwadratu daje $9$, jest $\sqrt{9} = 3$. Dlatego wykładnik $\frac{1}{2}$ oznacza pierwiastek kwadratowy, wykładnik $\frac{1}{3}$ oznacza pierwiastek sześcienny, a ogólnie $a^{\frac{m}{n}} = \sqrt[n]{a^m}$ (dla $a > 0$).'
done: Teraz te wzory mają pełny sens!
```

```callout
kind: definicja
title: Zestaw praw działań na potęgach
text: 'Dla dodatnich podstaw $a, b > 0$ i dowolnych wykładników wymiernych (a także rzeczywistych) $x, y$ obowiązują te same reguły: $$a^x \cdot a^y = a^{x + y} \qquad \frac{a^x}{a^y} = a^{x - y} \qquad (a^x)^y = a^{x \cdot y}$$ $$(a \cdot b)^x = a^x \cdot b^x \qquad \left(\frac{a}{b}\right)^x = \frac{a^x}{b^x}$$ Dzięki zamianie pierwiastków na potęgi o wykładniku ułamkowym możesz liczyć z pierwiastkami dokładnie tak samo jak ze zwykłymi potęgami.'
```

## Pierwiastki z liczb ujemnych: kiedy istnieją, a kiedy nie?

W liceum korzystamy z pierwiastków dowolnego stopnia $n \ge 2$. Tutaj czeka ważna różnica między stopniem **parzystym** a **nieparzystym**:

- **Stopień parzysty** ($\sqrt{a}$, $\sqrt[4]{a}$, $\sqrt[6]{a}$): podniesienie dowolnej liczby rzeczywistej (zarówno dodatniej, jak i ujemnej) do potęgi parzystej daje wynik **nieujemny**. Na przykład $(-2)^2 = 4$ oraz $(-2)^4 = 16$. Dlatego w zbiorze liczb rzeczywistych **nie istnieje** pierwiastek parzystego stopnia z liczby ujemnej (np. $\sqrt{-9}$ nie ma sensu w liczbach rzeczywistych). Dodatkowo sam pierwiastek parzystego stopnia z liczby nieujemnej jest zawsze nieujemny: $\sqrt{9} = 3$, a nie $\pm 3$.
- **Stopień nieparzysty** ($\sqrt[3]{a}$, $\sqrt[5]{a}$): podniesienie liczby ujemnej do potęgi nieparzystej daje liczbę **ujemną**, bo na przykład $(-2)^3 = (-2) \cdot (-2) \cdot (-2) = -8$. Dlatego pierwiastek stopnia nieparzystego z liczby ujemnej **istnieje** i jest liczbą ujemną:

$$
\sqrt[3]{-8} = -2 \qquad \text{oraz} \qquad \sqrt[5]{-32} = -2
$$

```callout
kind: uwaga
title: Najczęstszy błąd przy pierwiastkowaniu sumy
text: 'Pierwiastek z iloczynu równa się iloczynowi pierwiastków ($\sqrt{a \cdot b} = \sqrt{a} \cdot \sqrt{b}$), ale ta reguła **nie działa dla dodawania ani odejmowania**! Sprawdź na prostym przykładzie: $\sqrt{9 + 16} = \sqrt{25} = 5$, podczas gdy $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$. Zawsze najpierw wykonuj dodawanie lub odejmowanie pod pierwiastkiem.'
```

## Jak porównywać liczby zapisane potęgami i pierwiastkami?

Gdy chcesz porównać na przykład liczby $4^{30}$ oraz $8^{21}$, nie mnożysz ich na kalkulatorze. Zamiast tego sprowadzasz obie liczby do **wspólnej podstawy** (tutaj $2$) albo do **wspólnego wykładnika**:

$$
4^{30} = (2^2)^{30} = 2^{60} \qquad \text{oraz} \qquad 8^{21} = (2^3)^{21} = 2^{63}
$$

Teraz porównanie jest natychmiastowe i oczywiste: skoro $2^{60} < 2^{63}$, to $4^{30} < 8^{21}$.

## Ćwiczenia z rozwiązaniem

```reveal
title: 'Zadanie 1: Zamiana na jedną potęgę dwójki'
prompt: 'Zapisz wyrażenie $\frac{8^2 \cdot \sqrt{2}}{4^{-1}}$ w postaci jednej potęgi liczby $2$.'
hint: 'Zamień każdą liczbę na potęgę dwójki: $8 = 2^3$, $\sqrt{2} = 2^{\frac{1}{2}}$ oraz $4 = 2^2$.'
answer: 'Mamy $8^2 = (2^3)^2 = 2^6$, $\sqrt{2} = 2^{\frac{1}{2}}$ oraz $4^{-1} = (2^2)^{-1} = 2^{-2}$. Podstawiamy do ułamka: $$\frac{2^6 \cdot 2^{\frac{1}{2}}}{2^{-2}} = \frac{2^{6 + \frac{1}{2}}}{2^{-2}} = 2^{6{,}5 - (-2)} = 2^{8{,}5} = 2^{\frac{17}{2}}$$. Zwróć uwagę na odejmowanie ujemnego wykładnika w mianowniku: $6{,}5 - (-2) = 8{,}5$.'
```

```reveal
title: 'Zadanie 2: Pierwiastek z liczby ujemnej i potęga ułamkowa'
prompt: 'Oblicz wartość wyrażenia $\sqrt[3]{-27} + 16^{\frac{3}{4}} - \left(\frac{1}{3}\right)^{-2}$.'
hint: 'Policz każdy z trzech składników osobno. Pamiętaj, że $16^{\frac{3}{4}} = (\sqrt[4]{16})^3$, co znacznie ułatwia rachunek w pamięci.'
answer: 'Liczymy po kolei: $\sqrt[3]{-27} = -3$, ponieważ $(-3)^3 = -27$. Dalej $16^{\frac{3}{4}} = (\sqrt[4]{16})^3 = 2^3 = 8$. Trzeci składnik to $\left(\frac{1}{3}\right)^{-2} = 3^2 = 9$. Zbieramy wszystko razem: $-3 + 8 - 9 = -4$.'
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
        feedback: 'Minus w wykładniku odwraca podstawę, a nie stawia minusa przed liczbą: $3^{-2} = \frac{1}{3^2} = \frac{1}{9}$.'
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

- Potęgi o wykładnikach zerowym ($a^0 = 1$), ujemnym ($a^{-n} = \frac{1}{a^n}$) i ułamkowym ($a^{\frac{m}{n}} = \sqrt[n]{a^m}$) zostały zdefiniowane dokładnie tak, aby prawa działań na potęgach obowiązywały bez wyjątków.
- Minus w wykładniku oznacza **odwrotność liczby**, a nie zmianę jej znaku na ujemny.
- Pierwiastki stopnia **parzystego** istnieją w liczbach rzeczywistych tylko z liczb nieujemnych, natomiast pierwiastki stopnia **nieparzystego** istnieją również z liczb ujemnych.
- Zamiana pierwiastków na potęgi o wykładnikach ułamkowych oraz sprowadzanie do wspólnej podstawy pozwala błyskawicznie upraszczać i porównywać skomplikowane wyrażenia.
