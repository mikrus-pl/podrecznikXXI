---
title: Ułamki na osi liczbowej
requirements: ["kl4-6.1.21"]
minutes: 45
status: szkic
goals:
  - zaznaczysz ułamek zwykły na osi liczbowej,
  - odczytasz ułamek zaznaczony na osi,
  - zobaczysz, że ułamek o liczniku równym mianownikowi to 1.
keywords: [oś liczbowa, ułamek, odcinek jednostkowy]
---

## Gdzie mieszka trzy czwarte?

Na osi liczbowej każda liczba ma swój adres. Liczby naturalne $0, 1, 2, 3, \dots$ leżą w równych odstępach. Odcinek od $0$ do $1$ nazywamy **odcinkiem jednostkowym**.

A co leży **pomiędzy** $0$ i $1$? Ułamki! Żeby je znaleźć, dzielimy odcinek jednostkowy na równe części — dokładnie tak, jak kroiliśmy pizzę.

```callout
kind: wskazowka
title: Przepis na ułamek na osi
text: "1. Podziel odcinek od 0 do 1 na tyle równych części, ile wskazuje **mianownik**.  \n2. Od zera odlicz tyle części, ile wskazuje **licznik**.  \n3. Gotowe — tu mieszka Twój ułamek."
```

## Twoja kolej

Oś poniżej ma odcinek jednostkowy podzielony na 4 równe części. Kliknij albo przeciągnij punkt.

```numberline
title: Oś liczbowa — zadanie 1
task: 'Zaznacz na osi liczbę $\frac{3}{4}$.'
min: 0
max: 1
subdivisions: 4
target: 0.75
tolerance: 0.01
```

Teraz trudniej: każda jednostka jest podzielona na 3 części, a oś sięga aż do 2.

```numberline
title: Oś liczbowa — zadanie 2
task: Zaznacz na osi dwie trzecie.
min: 0
max: 2
subdivisions: 3
target: 0.6667
tolerance: 0.01
```

## Ułamki większe od jedności

Co się stanie, gdy odliczymy więcej części, niż ma jedna jednostka? Przejdziemy za $1$! Na przykład $\frac{5}{4}$ to pięć ćwiartek: cztery ćwiartki tworzą całą jedność, a piąta leży już za jedynką.

```numberline
title: Oś liczbowa — zadanie 3
task: 'Zaznacz na osi $\frac{5}{4}$.'
min: 0
max: 2
subdivisions: 4
target: 1.25
tolerance: 0.01
```

```callout
kind: zapamietaj
text: 'Gdy licznik jest równy mianownikowi, ułamek jest równy jedności: $\frac{4}{4} = \frac{6}{6} = \frac{10}{10} = 1$. Gdy licznik jest większy od mianownika — ułamek jest większy od 1.'
```

## Sprawdź się

```quiz
title: Odczytaj z osi
questions:
  - question: Odcinek od 0 do 1 podzielono na 6 równych części. Punkt A leży na czwartej kresce za zerem. Jaką liczbę oznacza punkt A?
    options:
      - text: '$\frac{4}{6}$'
        correct: true
      - text: '$\frac{6}{4}$'
        feedback: Mianownik to liczba części w odcinku jednostkowym — tu 6.
      - text: '$\frac{1}{4}$'
      - text: '$\frac{4}{10}$'
  - question: Który ułamek leży na osi dokładnie w tym samym miejscu co 1?
    options:
      - text: '$\frac{7}{7}$'
        correct: true
      - text: '$\frac{1}{7}$'
      - text: '$\frac{7}{1}$'
        feedback: 'Siedem całych to 7, a nie 1.'
      - text: '$\frac{0}{7}$'
        feedback: Zero siódmych to zero.
```

```order
title: Od najmniejszej do największej
task: Wyobraź sobie te liczby na osi liczbowej i ułóż je od najbliższej zera do najdalszej.
items:
  - '$\frac{1}{4}$'
  - '$\frac{1}{2}$'
  - '$\frac{3}{4}$'
  - '$1$'
  - '$\frac{5}{4}$'
```

```reveal
title: Zadanie z rozumowaniem
prompt: 'Na osi zaznaczono liczby $\frac{1}{2}$ i $\frac{1}{4}$. Która z nich leży bliżej zera? Uzasadnij.'
hint: Pomyśl, ile kroków trzeba zrobić od zera i jak długi jest każdy krok.
answer: 'Bliżej zera leży $\frac{1}{4}$. Do obu liczb robimy jeden krok od zera, ale krok o długości ćwiartki jest krótszy niż krok o długości połowy.'
```

## Podsumowanie

- Odcinek od $0$ do $1$ dzielimy na tyle równych części, ile wynosi **mianownik**, i odliczamy od zera tyle części, ile wynosi **licznik**.
- Ułamek, którego licznik jest równy mianownikowi, to $1$.
- Ułamki z licznikiem większym od mianownika leżą na osi **za jedynką**.
