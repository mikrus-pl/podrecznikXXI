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

A co leży **pomiędzy** $0$ i $1$? Ułamki! Żeby je znaleźć, dzielimy odcinek jednostkowy na równe części – dokładnie tak, jak kroiliśmy pizzę.

```steps
title: Od czekolady do osi
steps:
  - icon: 🍫
    text: 'Nad odcinkiem od $0$ do $1$ kładziemy tabliczkę czekolady. Jest dokładnie tak długa jak odcinek jednostkowy.'
  - text: 'Łamiemy ją na **4 równe** kawałki. Miejsca złamania przenosimy w dół, na oś – powstają kreski w równych odstępach.'
  - text: 'Każdy kawałek czekolady to $\frac{1}{4}$ tabliczki. Na osi to jeden **skok** o długości $\frac{1}{4}$.'
  - text: 'Od zera robimy **3** takie skoki i lądujemy w punkcie $\frac{3}{4}$.'
  - title: Wniosek
    text: '**Mianownik** mówi, na ile równych części dzielimy odcinek od 0 do 1. **Licznik** mówi, ile takich części odliczamy od zera.'
done: Rozumiem!
```

## Czekolada nad osią

```scene
model: matematyka/ulamki-na-osi
title: Czekolada nad osią liczbową
caption: Mianownik dzieli czekoladę (i odcinek od 0 do 1) na równe części. Licznik mówi, ile skoków robimy od zera.
height: 420
controls:
  - { id: d, label: Mianownik, type: slider, min: 1, max: 10, value: 4 }
  - { id: n, label: Licznik, type: slider, min: 0, max: 20, value: 3 }
  - { id: pasek, label: Czekolada nad osią, type: toggle, value: true }
steps:
  - title: Cała tabliczka
    text: 'Nad odcinkiem od 0 do 1 leży **cała** tabliczka czekolady.'
    focus: czekolada
    state: { d: 1, n: 0, pasek: true }
  - title: Łamiemy na 4
    text: 'Łamiemy czekoladę na **4 równe** kawałki. Przerywane linie pokazują, gdzie cięcia „spadają” na oś. Odcinek od 0 do 1 ma teraz 4 równe działki.'
    focus: dzialka
    state: { d: 4, n: 0 }
  - title: Jeden skok
    text: 'Jeden kawałek = jedna działka = $\frac{1}{4}$. Robimy jeden skok od zera.'
    focus: punkt
    state: { d: 4, n: 1 }
  - title: Trzy czwarte
    text: 'Trzy skoki od zera – jesteśmy w punkcie $\frac{3}{4}$. Zielone kawałki czekolady pokazują to samo.'
    focus: punkt
    state: { d: 4, n: 3 }
  - title: Cztery czwarte
    text: 'Cztery skoki to cała tabliczka: $\frac{4}{4} = 1$. Lądujemy dokładnie na jedynce.'
    focus: jeden
    state: { d: 4, n: 4 }
  - title: Za jedynką
    text: 'Piąta ćwiartka jest już z **drugiej** tabliczki. Punkt $\frac{5}{4}$ leży za jedynką.'
    state: { d: 4, n: 5 }
  - title: Inny mianownik
    text: 'Teraz dzielimy na **3** części. Dwa skoki po $\frac{1}{3}$ to $\frac{2}{3}$.'
    state: { d: 3, n: 2 }
parts:
  - id: czekolada
    name: Czekolada
    text: 'Tabliczka ma długość odcinka od 0 do 1. Dzielimy ją na tyle równych kawałków, ile wynosi **mianownik**.'
  - id: zero
    name: Zero
    text: Stąd zaczynamy odliczać skoki.
  - id: jeden
    name: Jeden
    text: 'Koniec odcinka jednostkowego. Ułamki z licznikiem równym mianownikowi leżą właśnie tutaj.'
  - id: dzialka
    name: Działka
    text: 'Jedna równa część odcinka od 0 do 1. Gdy dzielimy na 4 części, działka ma długość $\frac{1}{4}$; gdy na 3 – $\frac{1}{3}$.'
  - id: punkt
    name: Ułamek na osi
    text: 'Punkt, do którego dochodzimy po tylu skokach, ile wynosi **licznik**.'
```

```callout
kind: wskazowka
title: Przepis na ułamek na osi
text: |
  1. Podziel odcinek od $0$ do $1$ na tyle równych części, ile wskazuje **mianownik**.
  2. Od zera odlicz tyle części, ile wskazuje **licznik**.
  3. Gotowe – tu mieszka Twój ułamek.
```

## Twoja kolej

Oś poniżej ma odcinek jednostkowy podzielony na 4 równe części. Kliknij albo przeciągnij punkt.

```numberline
title: Oś liczbowa – zadanie 1
task: 'Zaznacz na osi liczbę $\frac{3}{4}$.'
min: 0
max: 1
subdivisions: 4
target: 0.75
tolerance: 0.01
```

Teraz trudniej: każda jednostka jest podzielona na 3 części, a oś sięga aż do 2.

```numberline
title: Oś liczbowa – zadanie 2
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
title: Oś liczbowa – zadanie 3
task: 'Zaznacz na osi $\frac{5}{4}$.'
min: 0
max: 2
subdivisions: 4
target: 1.25
tolerance: 0.01
```

```callout
kind: zapamietaj
text: 'Gdy licznik jest równy mianownikowi, ułamek jest równy jedności (na przykład $\frac{4}{4} = 1$, $\frac{6}{6} = 1$, $\frac{10}{10} = 1$). Gdy licznik jest większy od mianownika – ułamek jest większy od $1$.'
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
        feedback: Mianownik to liczba części w odcinku jednostkowym – tu 6.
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
