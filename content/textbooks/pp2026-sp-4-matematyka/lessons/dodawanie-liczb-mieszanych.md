---
title: Dodawanie i odejmowanie liczb mieszanych
requirements: ["kl4-6.1.27", "kl4-6.1.20"]
minutes: 45
status: szkic
goals:
  - dodasz liczby mieszane o jednakowych mianownikach, także gdy suma części ułamkowych przekracza 1,
  - odejmiesz liczbę mieszaną od liczby naturalnej,
  - odejmiesz liczby mieszane przez rozmienienie (pożyczenie) jednej całości.
keywords: [liczby mieszane, dodawanie liczb mieszanych, odejmowanie liczb mieszanych, pożyczanie całości]
---

## Dwa dzbanki soku jabłkowego

Staś przygotowuje sok na klasowy piknik. W jednym dzbanku ma $1\frac{3}{4}$ litra soku, a w drugim $2\frac{2}{4}$ litra. Ile litrów soku ma razem?

Przy dodawaniu liczb mieszanych postępujemy bardzo naturalnie: **całości dodajemy do całości, a ułamki do ułamków**. Gdy części ułamkowe razem przekroczą jedną całość, po prostu pakujemy pełną całość i dokładamy ją do całości!

```scene
model: matematyka/rozmienianie-calosci
title: Osobno całe, osobno ćwiartki
caption: Przełączaj etapy. Na górze zbierają się całe, na dole kawałki – a gdy kawałki dopełnią talerz, składają się w nową całą.
height: 460
params: { tryb: dodawanie, d: 4, c1: 1, n1: 3, c2: 2, n2: 2 }
controls:
  - id: etap
    label: Etap
    type: choice
    options: [{ value: 0, label: składniki }, { value: 1, label: osobno }, { value: 2, label: nowa całość }]
steps:
  - title: Dwa dzbanki
    text: 'W górnym rzędzie $1\frac{3}{4}$, w dolnym $2\frac{2}{4}$. Zamiast litrów soku – pizze i ćwiartki.'
    state: { d: 4, c1: 1, n1: 3, c2: 2, n2: 2, etap: 0 }
  - title: Całe do całych
    text: 'Wszystkie całe idą na górę: $1 + 2 = 3$.'
    state: { d: 4, c1: 1, n1: 3, c2: 2, n2: 2, etap: 1 }
    focus: calosci
  - title: Ćwiartki do ćwiartek
    text: 'Na dole zostały same ćwiartki: $\frac{3}{4} + \frac{2}{4} = \frac{5}{4}$. Razem $3\frac{5}{4}$.'
    state: { d: 4, c1: 1, n1: 3, c2: 2, n2: 2, etap: 1 }
    focus: czesci
  - title: Nowa cała
    text: 'Cztery ćwiartki dopełniają talerz i wędrują na górę jako **nowa cała**: $3\frac{5}{4} = 4\frac{1}{4}$.'
    state: { d: 4, c1: 1, n1: 3, c2: 2, n2: 2, etap: 2 }
    focus: nowa-calosc
  - title: Twoja kolej
    text: 'Policz $1\frac{2}{5} + 1\frac{4}{5}$. Przełączaj etapy i sprawdź, czy piąte części złożą się w całą.'
    state: { d: 5, c1: 1, n1: 2, c2: 1, n2: 4, etap: 0 }
parts:
  - id: calosci
    name: Całe
    text: 'Całe pizze dodajemy do całych.'
  - id: czesci
    name: Kawałki
    text: 'Ćwiartki dodajemy do ćwiartek – jak ułamki o tym samym mianowniku.'
  - id: nowa-calosc
    name: Nowa całość
    text: 'Gdy kawałków jest tyle, ile wynosi mianownik, składają się w **jedną całą**.'
  - id: zapis
    name: Zapis
    text: 'Gdy część ułamkowa wyjdzie niewłaściwa, wyłączamy z niej całości.'
```

```steps
title: Dodawanie z przekroczeniem jedności
steps:
  - icon: 🧃
    text: 'Dodajemy $1\frac{3}{4} + 2\frac{2}{4}$. Najpierw osobno całości i osobno ćwiartki!'
  - text: 'Całości: $1 + 2 = 3$. Ułamki: $\frac{3}{4} + \frac{2}{4} = \frac{5}{4}$. Razem mamy $3\frac{5}{4}$.'
  - text: 'Stop! W ułamku $\frac{5}{4}$ ukryła się jeszcze **jedna całość**, bo $\frac{5}{4} = 1\frac{1}{4}$.'
  - text: 'Dokładamy tę nową całość do trójki: $3 + 1\frac{1}{4} = 4\frac{1}{4}$.'
  - title: Wynik
    text: 'Staś ma razem **$4\frac{1}{4}$ litra** soku jabłkowego!'
done: Rozumiem!
```

Sprawdź dodawanie liczb mieszanych na osi liczbowej!

```numberline
title: Oś liczbowa – dodawanie liczb mieszanych
task: 'Oblicz w pamięci $1\frac{2}{5} + 1\frac{4}{5}$ i zaznacz wynik na osi liczbowej.'
min: 0
max: 4
subdivisions: 5
target: 3.2
tolerance: 0.01
```

Jeśli punkt stoi na $3\frac{1}{5}$ – znakomicie! Całości dały $1 + 1 = 2$, piąte części dały $\frac{6}{5} = 1\frac{1}{5}$, a razem $2 + 1\frac{1}{5} = 3\frac{1}{5}$.

## Odejmowanie od liczby naturalnej

Maja ma $4$ pełne metry wstążki i chce odciąć $1\frac{2}{5}$ metra na kokardy. Ile wstążki zostanie?

Nie możemy od razu odjąć $\frac{2}{5}$, bo przy liczbie $4$ nie ma żadnych piątych części. Co robimy? **Rozmieniamy jeden metr na $5$ piątych!** Zobacz, jak przebiega całe obliczenie krok po kroku:

```derivation
title: 'Odejmowanie od liczby naturalnej: $4 - 1\frac{2}{5}$'
steps:
  - label: 'Krok 1 – Odkładamy jedną całość do rozmienienia'
    eq: '4 = 3 + 1'
    op: 'Zamieniamy $1$ całość na $\frac{5}{5}$'
    why: 'W drugim składniku mamy piąte części, więc zamieniamy jeden cały metr na $5$ piątych, aby uzyskać ten sam mianownik.'
  - label: 'Krok 2 – Zapisujemy $4$ jako liczbę mieszaną'
    eq: '4 = 3\frac{5}{5}'
    op: 'Podstawiamy $3\frac{5}{5}$ w miejsce czwórki i odejmujemy'
    why: 'Teraz bez problemu odejmiemy osobno całości ($3 - 1$) i piąte części ($\frac{5}{5} - \frac{2}{5}$).'
  - label: 'Krok 3 – Wykonujemy odejmowanie'
    eq: '3\frac{5}{5} - 1\frac{2}{5} = 2\frac{3}{5}'
result: 'Mai zostanie jeszcze **$2\frac{3}{5}$ metra** wstążki.'
```

## Najważniejsza sztuczka: pożyczanie jednej całości

A co wtedy, gdy pierwszy ułamek jest **mniejszy** od drugiego? Zobacz przykład:

$$
3\frac{1}{4} - 1\frac{3}{4}
$$

Wyobraź sobie, że Antek ma na stole **3 całe pizze i 1 ćwiartkę**, a obiecał oddać kolegom **1 całą pizzę i 3 ćwiartki**. Z jednej ćwiartki nie da się odjąć trzech ćwiartek! Jak Antek sobie poradzi?

```scene
model: matematyka/rozmienianie-calosci
title: Rozmieniamy jedną całą pizzę
caption: Przełączaj etapy – kroimy tylko jedną całą pizzę, potem zabieramy i patrzymy, co zostało.
height: 440
params: { tryb: odejmowanie, d: 4, c1: 3, n1: 1, c2: 1, n2: 3 }
controls:
  - id: etap
    label: Etap
    type: choice
    options: [{ value: 0, label: start }, { value: 1, label: rozmień }, { value: 2, label: zabierz }, { value: 3, label: zostało }]
steps:
  - title: Trzy całe i ćwiartka
    text: 'Antek ma $3\frac{1}{4}$ pizzy. Ma oddać $1\frac{3}{4}$, a z **1** ćwiartki nie zabierze **3**.'
    state: { d: 4, c1: 3, n1: 1, c2: 1, n2: 3, etap: 0 }
  - title: Kroimy jedną całą
    text: 'Jedną całą pizzę kroimy na **4 ćwiartki**. Całych są teraz **2**, a ćwiartek $4 + 1 = 5$: $3\frac{1}{4} = 2\frac{5}{4}$.'
    state: { d: 4, c1: 3, n1: 1, c2: 1, n2: 3, etap: 1 }
    focus: rozmieniona
  - title: Zabieramy
    text: 'Teraz bez trudu: zabieramy **1 całą** i **3 ćwiartki**.'
    state: { d: 4, c1: 3, n1: 1, c2: 1, n2: 3, etap: 2 }
  - title: Zostało
    text: 'Ćwiartki zsuwają się na jeden talerz: zostało $1\frac{2}{4} = 1\frac{1}{2}$ pizzy.'
    state: { d: 4, c1: 3, n1: 1, c2: 1, n2: 3, etap: 3 }
    focus: zapis
  - title: Gdy kawałków nie ma wcale
    text: 'Wstążka Mai: $4 - 1\frac{2}{5}$. Rozmieniamy jedną całość na $\frac{5}{5}$: $4 = 3\frac{5}{5}$. Przełączaj etapy.'
    state: { d: 5, c1: 4, n1: 0, c2: 1, n2: 2, etap: 0 }
parts:
  - id: calosci
    name: Całe pizze
    text: 'Całości, których nie trzeba kroić.'
  - id: rozmieniona
    name: Rozmieniona pizza
    text: 'Jedna cała pokrojona na tyle kawałków, ile wynosi mianownik. Ilość pizzy się nie zmieniła – zmienił się tylko zapis.'
  - id: czesci
    name: Ćwiartka z początku
    text: 'Ten kawałek był od początku. Razem z ćwiartkami z rozmienionej pizzy daje $\frac{5}{4}$.'
  - id: zapis
    name: Zapis
    text: 'Całych o $1$ mniej, a do licznika dodajemy mianownik.'
```

```steps
title: Kroimy jedną z całych pizz!
steps:
  - icon: 🍕
    text: 'Mamy **3 całe** pizze i **1 ćwiartkę**: $3\frac{1}{4}$. Trzeba odjąć $1\frac{3}{4}$.'
  - text: 'Nie możemy zabrać 3 ćwiartek z 1 ćwiartki. Bierzemy więc **1 z 3 całych pizz** i kroimy ją na **4 ćwiartki** ($\frac{4}{4}$).'
  - text: 'Ile mamy teraz? Zostały **2 całe** pizze, a ćwiartek jest razem $4 + 1 = 5$. Zatem $3\frac{1}{4} = 2\frac{5}{4}$.'
  - text: 'Teraz już bez trudu odejmujemy $1\frac{3}{4}$: od $2$ całości odejmujemy $1$, a od $5$ ćwiartek odejmujemy $3$!'
  - title: Wynik i skrócenie
    text: 'Otrzymujemy $1\frac{2}{4}$, a po skróceniu ułamka przez $2$ wynik to **$1\frac{1}{2}$** pizzy.'
done: Genialne!
```

Zobacz ten sam rachunek w czytelnym zapisie krok po kroku:

```derivation
title: 'Odejmowanie z pożyczaniem jednej całości: $3\frac{1}{4} - 1\frac{3}{4}$'
steps:
  - label: 'Krok 1 – Zapisujemy działanie'
    eq: '3\frac{1}{4} - 1\frac{3}{4}'
    op: 'Rozmieniamy $1$ całość z trójki na $\frac{4}{4}$ i dokładamy do $\frac{1}{4}$'
    why: 'Z jednej ćwiartki nie da się odjąć trzech ćwiartek – po rozmienieniu $3\frac{1}{4}$ zmienia się w $2\frac{5}{4}$.'
  - label: 'Krok 2 – Odejmujemy całości i ćwiartki'
    eq: '2\frac{5}{4} - 1\frac{3}{4} = 1\frac{2}{4}'
    op: 'Skracamy część ułamkową przez $2$'
    why: 'Dwie ćwiartki to dokładnie jedna połowa, więc zapisujemy wynik w najprostszej postaci.'
  - label: 'Krok 3 – Najprostsza postać wyniku'
    eq: '1\frac{2}{4} = 1\frac{1}{2}'
result: 'Antkowi zostało **$1\frac{1}{2}$ pizzy**.'
```

To działa dokładnie tak samo jak rozmienianie banknotu 10 zł na dziesięć monet po 1 zł w sklepie – kwota się nie zmienia, ale możesz swobodnie wydać resztę!

```callout
kind: zapamietaj
title: Jak rozmienić jedną całość?
text: |
  Zmniejsz liczbę całości o **1**, a do licznika **dodaj mianownik** (bo jedna całość ma tyle części, ile wynosi mianownik):
  - dla $3\frac{1}{4}$: zostają $2$ całości i $1 + 4 = 5$ ćwiartek, czyli $3\frac{1}{4} = 2\frac{5}{4}$,
  - dla $5\frac{2}{7}$: zostają $4$ całości i $2 + 7 = 9$ siódmych, czyli $5\frac{2}{7} = 4\frac{9}{7}$,
  - dla $6$: zostaje $5$ całości i jedna zamieniona na ósme, czyli $6 = 5\frac{8}{8}$.
```

```callout
kind: uwaga
title: Najczęstszy błąd przy odejmowaniu
text: 'W przykładzie $3\frac{1}{4} - 1\frac{3}{4}$ **nie wolno** odwracać odejmowania ułamków i liczyć $\frac{3}{4} - \frac{1}{4}$! Gdyby tak zrobić, wyszłoby $2\frac{2}{4} = 2\frac{1}{2}$ – o całą jedność za dużo! Zawsze sprawdzaj wynik dodawaniem: $1\frac{2}{4} + 1\frac{3}{4} = 2\frac{5}{4}$, a po wyłączeniu całości $2\frac{5}{4} = 3\frac{1}{4}$. Zgadza się!'
```

Sprawdź wynik tego odejmowania na osi liczbowej. Zauważ, jak pięknie widać skok w lewo!

```numberline
title: Oś liczbowa – odejmowanie z pożyczaniem
task: 'Oblicz $3\frac{1}{4} - 1\frac{3}{4}$ i zaznacz wynik na osi liczbowej.'
min: 0
max: 4
subdivisions: 4
target: 1.5
tolerance: 0.01
```

## Trening rozmieniania całości

Zanim rozwiążesz quiz, połącz każdą liczbę z jej „rozmienioną” postacią, gotową do odejmowania!

```match
title: Rozmieniamy jedną całość
pairs:
  - { left: '$4$', right: '$3\frac{5}{5}$' }
  - { left: '$3\frac{1}{4}$', right: '$2\frac{5}{4}$' }
  - { left: '$5\frac{2}{7}$', right: '$4\frac{9}{7}$' }
  - { left: '$2\frac{1}{6}$', right: '$1\frac{7}{6}$' }
  - { left: '$6\frac{3}{8}$', right: '$5\frac{11}{8}$' }
```

## Sprawdź się

```quiz
title: Liczby mieszane w akcji
questions:
  - question: 'Oblicz $2\frac{3}{7} + 1\frac{2}{7}$.'
    options:
      - text: '$3\frac{5}{7}$'
        correct: true
      - text: '$3\frac{5}{14}$'
        feedback: Mianownik 7 zostaje bez zmian!
      - text: '$4\frac{5}{7}$'
        feedback: '$2 + 1 = 3$, a $\frac{5}{7}$ nie przekracza jeszcze jedności.'
      - text: '$1\frac{1}{7}$'
  - question: 'Ile wynosi $3\frac{4}{5} + 2\frac{3}{5}$?'
    options:
      - text: '$6\frac{2}{5}$'
        correct: true
      - text: '$5\frac{7}{5}$'
        feedback: Z ułamka $\frac{7}{5}$ trzeba jeszcze wyłączyć 1 całość!
      - text: '$5\frac{2}{5}$'
        feedback: Po wyłączeniu całości z $\frac{7}{5}$ trzeba dodać 1 do pięciu całości.
      - text: '$6\frac{1}{5}$'
    explanation: |
      Dodajemy osobno całości i osobno piąte części:

      $$
      3 + 2 = 5
      $$

      $$
      \frac{4}{5} + \frac{3}{5} = \frac{7}{5}
      $$

      Wyłączamy całość z ułamka niewłaściwego ($\frac{7}{5} = 1\frac{2}{5}$) i dokładamy ją do pięciu całości:

      $$
      5 + 1\frac{2}{5} = 6\frac{2}{5}
      $$
  - question: 'Oblicz $5 - 2\frac{3}{8}$.'
    options:
      - text: '$2\frac{5}{8}$'
        correct: true
      - text: '$3\frac{3}{8}$'
        feedback: Nie odejmujemy samych całości – z piątki trzeba rozmienić 1 na $\frac{8}{8}$!
      - text: '$3\frac{5}{8}$'
        feedback: Po rozmienieniu 1 z 5 zostają 4 całości, a $4 - 2 = 2$.
      - text: '$2\frac{3}{8}$'
    explanation: |
      Rozmieniamy jedną całość z piątki na ósme części:

      $$
      5 = 4\frac{8}{8}
      $$

      Teraz odejmujemy całości i ułamki:

      $$
      4\frac{8}{8} - 2\frac{3}{8} = 2\frac{5}{8}
      $$
  - question: 'Ile wynosi $4\frac{1}{6} - 1\frac{5}{6}$? Zapisz wynik najprościej.'
    options:
      - text: '$2\frac{1}{3}$'
        correct: true
      - text: '$3\frac{4}{6}$'
        feedback: Pamiętaj, nie wolno odwracać kolejności ułamków! Rozmień 1 z czwórki.
      - text: '$2\frac{4}{6}$'
        feedback: 'Z 4 pożyczamy 1: $4\frac{1}{6} = 3\frac{7}{6}$, a $7 - 5 = 2$, czyli $2\frac{2}{6} = 2\frac{1}{3}$.'
      - text: '$3\frac{1}{3}$'
    explanation: |
      Rozmieniamy jedną całość na szóste części:

      $$
      4\frac{1}{6} = 3\frac{7}{6}
      $$

      Odejmujemy całości i szóste części:

      $$
      3\frac{7}{6} - 1\frac{5}{6} = 2\frac{2}{6}
      $$

      Na koniec skracamy część ułamkową przez $2$:

      $$
      2\frac{2}{6} = 2\frac{1}{3}
      $$
  - question: 'Z worka o masie $6\frac{1}{5}$ kg odsypano $2\frac{3}{5}$ kg mąki. Ile mąki zostało w worku?'
    options:
      - text: '$3\frac{3}{5}$ kg'
        correct: true
      - text: '$4\frac{2}{5}$ kg'
        feedback: Nie odwracamy odejmowania ułamków! Rozmieniamy 1 kg na $\frac{5}{5}$ kg.
      - text: '$3\frac{2}{5}$ kg'
        feedback: 'Po rozmienieniu mamy $5\frac{6}{5} - 2\frac{3}{5} = 3\frac{3}{5}$.'
      - text: '$4\frac{3}{5}$ kg'
```

```reveal
title: Zadanie 1 – cztery przykłady na rozgrzewkę
prompt: |
  Oblicz i doprowadź wyniki do najprostszej postaci:  
  a) $2\frac{5}{8} + 3\frac{7}{8}$  
  b) $7 - 4\frac{2}{9}$  
  c) $5\frac{2}{7} - 2\frac{5}{7}$  
  d) $4\frac{3}{10} - 1\frac{7}{10}$
hint: 'W przykładach c i d rozmieniasz 1 całość na ułamek o takim samym mianowniku.'
steps:
  - label: 'Podpunkt a) – Dodajemy całości i ósme części'
    eq: '2\frac{5}{8} + 3\frac{7}{8} = 5\frac{12}{8}'
    op: 'Wyłączamy $1$ całość z ułamka $\frac{12}{8}$'
    why: 'W $12$ ósmych mieści się jedna całość ($\frac{8}{8}$) i zostają jeszcze $\frac{4}{8}$, więc dodajemy $1$ do pięciu całości.'
  - eq: '5\frac{12}{8} = 6\frac{4}{8}'
    op: 'Skracamy część ułamkową przez $4$'
    why: 'Cztery ósme to dokładnie jedna połowa.'
  - eq: '6\frac{4}{8} = 6\frac{1}{2}'
  - label: 'Podpunkt b) – Rozmieniamy $1$ całość z siódemki na dziewiąte'
    eq: '7 = 6\frac{9}{9}'
    op: 'Odejmujemy $4\frac{2}{9}$ od $6\frac{9}{9}$'
    why: 'Mamy już dziewiąte części, więc odejmujemy osobno całości ($6 - 4$) i liczniki ($9 - 2$).'
  - eq: '6\frac{9}{9} - 4\frac{2}{9} = 2\frac{7}{9}'
  - label: 'Podpunkt c) – Rozmieniamy $1$ całość na siódme'
    eq: '5\frac{2}{7} = 4\frac{9}{7}'
    op: 'Odejmujemy $2\frac{5}{7}$ od $4\frac{9}{7}$'
    why: 'Z $9$ siódmych możemy już bez trudu zabrać $5$ siódmych.'
  - eq: '4\frac{9}{7} - 2\frac{5}{7} = 2\frac{4}{7}'
  - label: 'Podpunkt d) – Rozmieniamy $1$ całość na dziesiąte'
    eq: '4\frac{3}{10} = 3\frac{13}{10}'
    op: 'Odejmujemy $1\frac{7}{10}$ od $3\frac{13}{10}$'
    why: 'Odejmujemy osobno całości ($3 - 1$) i dziesiąte ($13 - 7$).'
  - eq: '3\frac{13}{10} - 1\frac{7}{10} = 2\frac{6}{10}'
    op: 'Skracamy ułamek $\frac{6}{10}$ przez $2$'
    why: 'Liczby $6$ i $10$ są parzyste, więc doprowadzamy wynik do najprostszej postaci.'
  - eq: '2\frac{6}{10} = 2\frac{3}{5}'
result: 'Najprostsze wyniki: a) **$6\frac{1}{2}$**, b) **$2\frac{7}{9}$**, c) **$2\frac{4}{7}$**, d) **$2\frac{3}{5}$**.'
```

```reveal
title: Zadanie 2 – trasa rowerowa Niny
prompt: 'Nina zaplanowała sobotnią wycieczkę rowerową o długości $10$ km. Przed południem przejechała $3\frac{4}{5}$ km, a po przerwie jeszcze $2\frac{3}{5}$ km. Ile kilometrów zostało jej jeszcze do celu?'
hint: 'Najpierw dodaj oba przejechane odcinki, a potem odejmij sumę od $10$ km.'
steps:
  - label: 'Krok 1 – Dodajemy oba przejechane odcinki'
    eq: '3\frac{4}{5} + 2\frac{3}{5} = 5\frac{7}{5}'
    op: 'Wyłączamy $1$ całość z ułamka $\frac{7}{5}$'
    why: 'Pięć piątych to dodatkowy cały kilometr, więc dokładamy $1$ do pięciu kilometrów i zostają $\frac{2}{5}$.'
  - eq: '5\frac{7}{5} = 6\frac{2}{5}'
    note: 'Nina przejechała łącznie $6\frac{2}{5}\text{ km}$.'
    op: 'Rozmieniamy $1\text{ km}$ z całej trasy ($10\text{ km}$) na piąte części'
    why: 'Dzięki zapisaniu $10$ jako $9\frac{5}{5}$ będziemy mieć piąte części do odejmowania.'
  - label: 'Krok 2 – Zamiana $10\text{ km}$ przed odejmowaniem'
    eq: '10 = 9\frac{5}{5}'
    op: 'Odejmujemy przejechaną drogę od całej trasy'
    why: 'Odejmujemy osobno całości ($9 - 6$) i piąte części ($\frac{5}{5} - \frac{2}{5}$).'
  - label: 'Krok 3 – Droga pozostała do celu'
    eq: '9\frac{5}{5} - 6\frac{2}{5} = 3\frac{3}{5}'
result: 'Ninie zostało jeszcze do przejechania **$3\frac{3}{5}\text{ km}$**.'
```

```reveal
title: Zadanie 3 – druga metoda (wyzwanie)
prompt: 'Czy odejmowanie $3\frac{1}{4} - 1\frac{3}{4}$ można wykonać inaczej – zamieniając obie liczby mieszane na ułamki niewłaściwe? Sprawdź, czy wyjdzie ten sam wynik!'
hint: 'Zamień $3\frac{1}{4}$ i $1\frac{3}{4}$ na ćwiartki, odejmij, a na koniec wyłącz całości i skróć.'
steps:
  - label: 'Krok 1 – Zamieniamy pierwszą liczbę mieszaną na ćwiartki'
    eq: '3\frac{1}{4} = \frac{13}{4}'
    op: 'Zamieniamy drugą liczbę mieszaną na ćwiartki'
    why: 'Jedna cała pizza to $4$ ćwiartki, więc $1\frac{3}{4}$ to razem $4 + 3 = 7$ ćwiartek.'
  - label: 'Krok 2 – Zamieniamy drugą liczbę mieszaną na ćwiartki'
    eq: '1\frac{3}{4} = \frac{7}{4}'
    op: 'Odejmujemy otrzymane ułamki niewłaściwe'
    why: 'Oba ułamki mają mianownik $4$, więc wystarczy odjąć liczniki ($13 - 7$).'
  - label: 'Krok 3 – Odejmujemy ćwiartki'
    eq: '\frac{13}{4} - \frac{7}{4} = \frac{6}{4}'
    op: 'Wyłączamy całość z ułamka $\frac{6}{4}$'
    why: 'W sześciu ćwiartkach mieści się jedna całość ($\frac{4}{4}$) i zostają $2$ ćwiartki.'
  - label: 'Krok 4 – Wyłączenie całości'
    eq: '\frac{6}{4} = 1\frac{2}{4}'
    op: 'Skracamy ułamek $\frac{2}{4}$ przez $2$'
    why: 'Zapisujemy wynik w najprostszej postaci.'
  - label: 'Krok 5 – Najprostsza postać'
    eq: '1\frac{2}{4} = 1\frac{1}{2}'
result: 'Tak – wychodzi dokładnie tyle samo: **$1\frac{1}{2}$**! Przy dużych całościach (np. $25\frac{1}{4} - 12\frac{3}{4}$) rozmienienie jednej całości jest jednak o wiele szybsze niż mnożenie $25 \cdot 4$.'
```

## Podsumowanie

- Dodając liczby mieszane, dodajemy osobno całości i osobno ułamki; gdy ułamek jest niewłaściwy, wyłączamy całości i dokładamy je do części całkowitej.
- Odejmując liczbę mieszaną od liczby naturalnej, rozmieniamy $1$ całość na ułamek o potrzebnym mianowniku (np. $4 = 3\frac{5}{5}$).
- Gdy w odejmowaniu pierwszy ułamek jest mniejszy od drugiego, **pożyczamy 1 całość**: zmniejszamy całości o $1$, a do licznika dodajemy mianownik (np. $3\frac{1}{4} = 2\frac{5}{4}$).
- Wynik zawsze warto sprawdzić działaniem odwrotnym – dodawaniem!
