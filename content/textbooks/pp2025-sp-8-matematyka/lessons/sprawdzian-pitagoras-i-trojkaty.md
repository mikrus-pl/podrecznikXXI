---
title: "Sprawdzian: twierdzenie Pitagorasa i trójkąty szczególne"
kind: sprawdzian
requirements: ["kl7-8.VIII.7", "kl7-8.IX.2"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz samodzielnie opanowanie twierdzenia Pitagorasa, twierdzenia odwrotnego oraz trójkątów 45°–45°–90° i 30°–60°–90°,'
  - 'rozwiążesz zadania zamknięte i otwarte w formule zbliżonej do sprawdzianu klasowego oraz egzaminu ósmoklasisty,'
  - 'ocenisz swój wynik według skali punktowej i zaplanujesz, które zagadnienia wymagają jeszcze krótkiej powtórki.'
keywords: [sprawdzian, twierdzenie Pitagorasa, twierdzenie odwrotne, trójkąt 45-45-90, trójkąt 30-60-90, układ współrzędnych, samoocena]
---

## Zasady sprawdzianu

Przygotuj czystą kartkę, długopis i ołówek do rysunków pomocniczych. Na cały sprawdzian przeznacz **45 minut** – bez zaglądania do notatek!

- **Część I (zadania zamknięte 1–9):** po **1 punkcie** za każdą poprawną odpowiedź (razem **9 punktów**).
- **Część II (zadania otwarte 10–12):** po **3 punkty** za pełne rozwiązanie z obliczeniami i odpowiedzią (razem **9 punktów**).
- **Łącznie do zdobycia: 18 punktów.** Dopiero po zapisaniu własnych rozwiązań odsłoń klucz w zadaniach otwartych i zlicz punkty w tabeli samooceny!

```callout
kind: wskazowka
title: Jak nie stracić łatwych punktów?
text: 'Przy każdym zadaniu narysuj choćby mały szkic i oznacz dane długości. Sprawdzaj dokładnie, czy pytanie dotyczy **boku**, **wysokości**, **obwodu**, czy **pola**, oraz czy podana jest **przekątna**, czy **bok**!'
```

## Część I – zadania zamknięte (9 punktów)

```quiz
title: 'Sprawdzian – część testowa (zadania 1–9)'
questions:
  - question: 'Zadanie 1. Przyprostokątne trójkąta prostokątnego mają długości $9\ \text{cm}$ i $12\ \text{cm}$. Jaką długość ma przeciwprostokątna tego trójkąta?'
    options:
      - text: '$15\ \text{cm}$'
        correct: true
      - text: '$21\ \text{cm}$'
        feedback: 'W twierdzeniu Pitagorasa dodajemy kwadraty boków ($9^2 + 12^2 = 225$), a nie same boki.'
      - text: '$\sqrt{63}\ \text{cm}$'
        feedback: 'Tutaj szukasz najdłuższego boku (przeciwprostokątnej), więc kwadraty dodajemy, nie odejmujemy.'
      - text: '$14\ \text{cm}$'
        feedback: 'Sprawdź: $14^2 = 196$, a $81 + 144 = 225$, czyli $15^2$.'
    explanation: |
      Z twierdzenia Pitagorasa (trzykrotność trójki $3, 4, 5$):

      $$
      c^2 = 9^2 + 12^2
      $$

      $$
      c^2 = 81 + 144 = 225
      $$

      $$
      c = 15\ \text{cm}
      $$
  - question: 'Zadanie 2. Przeciwprostokątna trójkąta prostokątnego ma długość $13\ \text{cm}$, a jedna z przyprostokątnych ma długość $5\ \text{cm}$. Jakie jest pole tego trójkąta?'
    options:
      - text: '$30\ \text{cm}^2$'
        correct: true
      - text: '$12\ \text{cm}^2$'
        feedback: '$12\ \text{cm}$ to długość drugiej przyprostokątnej – trzeba jeszcze policzyć pole: $\frac{1}{2} \cdot 5 \cdot 12$.'
      - text: '$60\ \text{cm}^2$'
        feedback: 'We wzorze na pole trójkąta prostokątnego pamiętaj o podzieleniu przez $2$: $\frac{5 \cdot 12}{2} = 30\ \text{cm}^2$.'
      - text: '$32{,}5\ \text{cm}^2$'
        feedback: 'Do wzoru na pole trójkąta prostokątnego wstawiamy przyprostokątne ($5$ i $12$), a nie przeciwprostokątną ($13$)!'
    explanation: |
      Najpierw obliczamy drugą przyprostokątną z twierdzenia Pitagorasa:

      $$
      b^2 = 13^2 - 5^2 = 169 - 25
      $$

      $$
      b = \sqrt{144} = 12\ \text{cm}
      $$

      Teraz obliczamy pole trójkąta prostokątnego:

      $$
      P = \frac{1}{2} \cdot 5 \cdot 12 = 30\ \text{cm}^2
      $$
  - question: 'Zadanie 3. Która z poniższych trójek długości boków tworzy trójkąt prostokątny?'
    options:
      - text: '$10\ \text{cm}$, $24\ \text{cm}$, $26\ \text{cm}$'
        correct: true
      - text: '$5\ \text{cm}$, $7\ \text{cm}$, $9\ \text{cm}$'
        feedback: 'Sprawdź: $5^2 + 7^2 = 74$, podczas gdy $9^2 = 81$ ($74 \neq 81$).'
      - text: '$6\ \text{cm}$, $9\ \text{cm}$, $12\ \text{cm}$'
        feedback: 'Sprawdź: $6^2 + 9^2 = 117$, podczas gdy $12^2 = 144$ ($117 \neq 144$).'
      - text: '$8\ \text{cm}$, $12\ \text{cm}$, $15\ \text{cm}$'
        feedback: 'Sprawdź: $8^2 + 12^2 = 208$, podczas gdy $15^2 = 225$ ($208 \neq 225$).'
    explanation: |
      Sprawdzamy warunek twierdzenia odwrotnego dla boków $10, 24, 26$ (dwukrotność trójki $5, 12, 13$):

      $$
      10^2 + 24^2 = 100 + 576 = 676
      $$

      $$
      26^2 = 676
      $$

      Ponieważ suma kwadratów krótszych boków równa się kwadratowi najdłuższego, trójkąt jest prostokątny.
  - question: 'Zadanie 4. Przekątne rombu mają długości $12\ \text{cm}$ i $16\ \text{cm}$. Ile wynosi obwód tego rombu?'
    options:
      - text: '$40\ \text{cm}$'
        correct: true
      - text: '$10\ \text{cm}$'
        feedback: '$10\ \text{cm}$ to długość jednego boku rombu – obwód to cztery takie boki.'
      - text: '$80\ \text{cm}$'
        feedback: 'Przekątne rombu dzielą się na POŁOWY ($6\ \text{cm}$ i $8\ \text{cm}$), więc bok ma $10\ \text{cm}$, nie $20\ \text{cm}$!'
      - text: '$56\ \text{cm}$'
        feedback: 'Obwodu rombu nie liczy się z sumy przekątnych – najpierw wyznacz bok z twierdzenia Pitagorasa.'
    explanation: |
      Połowy przekątnych rombu wynoszą $6\ \text{cm}$ i $8\ \text{cm}$, więc długość boku to:

      $$
      a = \sqrt{6^2 + 8^2} = \sqrt{100} = 10\ \text{cm}
      $$

      Obwód rombu (cztery równe boki):

      $$
      Ob = 4 \cdot 10 = 40\ \text{cm}
      $$
  - question: 'Zadanie 5. W układzie współrzędnych dane są punkty $A = (-3, 4)$ i $B = (5, -2)$. Jaka jest długość odcinka $AB$?'
    options:
      - text: '$10$'
        correct: true
      - text: '$14$'
        feedback: '$8 + 6 = 14$ to suma przesunięć w poziomie i pionie, a długość odcinka liczymy z $\sqrt{8^2 + 6^2}$.'
      - text: '$\sqrt{8}$'
        feedback: 'Uważaj na znaki! Od $-3$ do $5$ jest $\Delta x = 8$, a od $4$ do $-2$ jest $\Delta y = -6$.'
      - text: '$\sqrt{28}$'
        feedback: 'Kwadrat liczby ujemnej jest dodatni: $(-6)^2 = 36$, więc pod pierwiastkiem mamy $64 + 36 = 100$.'
    explanation: |
      Obliczamy przesunięcia w poziomie i w pionie:

      $$
      \Delta x = 5 - (-3) = 8, \qquad \Delta y = -2 - 4 = -6
      $$

      Stosujemy twierdzenie Pitagorasa:

      $$
      |AB| = \sqrt{8^2 + (-6)^2}
      $$

      $$
      |AB| = \sqrt{64 + 36} = 10
      $$
  - question: 'Zadanie 6. Przekątna kwadratu ma długość $8\ \text{cm}$. Jakie jest pole tego kwadratu?'
    options:
      - text: '$32\ \text{cm}^2$'
        correct: true
      - text: '$64\ \text{cm}^2$'
        feedback: '$64\ \text{cm}^2$ to pole kwadratu o BOKU $8\ \text{cm}$, a tutaj $8\ \text{cm}$ ma przekątna!'
      - text: '$16\ \text{cm}^2$'
        feedback: 'Sprawdź wzór $P = \frac{d^2}{2}$: kwadrat przekątnej to $64$, a jego połowa to $32\ \text{cm}^2$.'
      - text: '$16\sqrt{2}\ \text{cm}^2$'
        feedback: 'Bok to $4\sqrt{2}\ \text{cm}$, więc jego kwadrat to $(4\sqrt{2})^2 = 16 \cdot 2 = 32\ \text{cm}^2$ (bez pierwiastka).'
    explanation: |
      Korzystamy ze wzoru na pole kwadratu z przekątnej ($P = \frac{d^2}{2}$):

      $$
      P = \frac{8^2}{2}
      $$

      $$
      P = \frac{64}{2} = 32\ \text{cm}^2
      $$
  - question: 'Zadanie 7. W trójkącie prostokątnym o kątach ostrych $30^\circ$ i $60^\circ$ najkrótszy bok ma długość $7\ \text{cm}$. Jaki jest obwód tego trójkąta?'
    options:
      - text: '$(21 + 7\sqrt{3})\ \text{cm}$'
        correct: true
      - text: '$(21 + 7\sqrt{2})\ \text{cm}$'
        feedback: 'W trójkącie $30^\circ$–$60^\circ$–$90^\circ$ pojawia się $\sqrt{3}$, a nie $\sqrt{2}$!'
      - text: '$28\sqrt{3}\ \text{cm}$'
        feedback: 'Nie można dodawać liczb bez pierwiastka i z pierwiastkiem w jedną liczbę: $21 + 7\sqrt{3} \neq 28\sqrt{3}$!'
      - text: '$(14 + 7\sqrt{3})\ \text{cm}$'
        feedback: 'Pamiętaj o dodaniu wszystkich TRZECH boków: $7 + 14 + 7\sqrt{3} = 21 + 7\sqrt{3}\ \text{cm}$.'
    explanation: 'Boki tego trójkąta to $7\ \text{cm}$, $14\ \text{cm}$ i $7\sqrt{3}\ \text{cm}$, więc obwód wynosi $7 + 14 + 7\sqrt{3} = (21 + 7\sqrt{3})\ \text{cm}$.'
  - question: 'Zadanie 8. Jakie jest pole trójkąta równobocznego o boku długości $12\ \text{cm}$?'
    options:
      - text: '$36\sqrt{3}\ \text{cm}^2$'
        correct: true
      - text: '$6\sqrt{3}\ \text{cm}^2$'
        feedback: '$6\sqrt{3}\ \text{cm}$ to wysokość tego trójkąta, a pytanie dotyczy jego pola!'
      - text: '$72\sqrt{3}\ \text{cm}^2$'
        feedback: 'We wzorze $P = \frac{a^2\sqrt{3}}{4}$ dzielimy przez $4$, nie przez $2$: $\frac{144\sqrt{3}}{4} = 36\sqrt{3}\ \text{cm}^2$.'
      - text: '$144\sqrt{3}\ \text{cm}^2$'
        feedback: 'Zapomniano podzielić przez $4$ we wzorze na pole trójkąta równobocznego.'
    explanation: |
      Podstawiamy bok $a = 12\ \text{cm}$ do wzoru $P = \frac{a^2\sqrt{3}}{4}$:

      $$
      P = \frac{12^2\sqrt{3}}{4}
      $$

      $$
      P = \frac{144\sqrt{3}}{4} = 36\sqrt{3}\ \text{cm}^2
      $$
  - question: 'Zadanie 9. Drabina o długości $6{,}5\ \text{m}$ opiera się o pionową ścianę, a jej podstawa stoi na płaskim podłożu w odległości $2{,}5\ \text{m}$ od ściany. Na jaką wysokość sięga czubek drabiny?'
    options:
      - text: '$6\ \text{m}$'
        correct: true
      - text: '$4\ \text{m}$'
        feedback: 'Nie odejmujemy samych długości ($6{,}5 - 2{,}5$), lecz ich kwadraty: $\sqrt{6{,}5^2 - 2{,}5^2}$.'
      - text: '$5\ \text{m}$'
        feedback: 'Sprawdź: $5^2 + 2{,}5^2 = 31{,}25$, podczas gdy $6{,}5^2 = 42{,}25$.'
      - text: '$7\ \text{m}$'
        feedback: 'Czubek drabiny nie może sięgać wyżej niż wynosi długość samej drabiny ($6{,}5\ \text{m}$)!'
    explanation: |
      Z twierdzenia Pitagorasa wyznaczamy kwadrat wysokości $h$:

      $$
      h^2 = 6{,}5^2 - 2{,}5^2
      $$

      $$
      h^2 = 42{,}25 - 6{,}25 = 36
      $$

      Wyciągamy pierwiastek kwadratowy:

      $$
      h = 6\ \text{m}
      $$
```

## Część II – zadania otwarte (9 punktów)

Zapisz pełne obliczenia na swojej kartce. Po zakończeniu pracy odsłoń klucz i przyznaj sobie punkty według podanych kryteriów.

```reveal
title: 'Zadanie 10 (3 pkt) – pole trapezu równoramiennego'
prompt: 'Trapez równoramienny ma podstawy długości $22\ \text{cm}$ i $10\ \text{cm}$ oraz ramię długości $10\ \text{cm}$. Oblicz pole tego trapezu.'
hint: 'Opuść dwie wysokości z końców krótszej podstawy i wyznacz długość odciętych odcinków przy dłuższej podstawie.'
idea: 'Wysokości opuszczone z końców krótszej podstawy odcinają po bokach dwa jednakowe trójkąty prostokątne. W każdym znamy przeciwprostokątną (ramię $10\ \text{cm}$) i jedną przyprostokątną, a brakującą – wysokość trapezu – daje twierdzenie Pitagorasa. Potem pole liczymy ze wzoru na pole trapezu.'
steps:
  - text: 'Między wysokościami powstaje prostokąt, więc środkowy kawałek dłuższej podstawy ma $10\ \text{cm}$. Reszta dzieli się po równo na dwa odcinki boczne, bo trapez jest równoramienny:'
    eq: 'x = \frac{22 - 10}{2} = 6\ \text{cm}'
    op: 'Zapisujemy twierdzenie Pitagorasa dla bocznego trójkąta'
    why: 'Przyprostokątne to wysokość $h$ i odcinek $x = 6\ \text{cm}$, a przeciwprostokątna – ramię $10\ \text{cm}$, bo leży naprzeciw kąta prostego.'
  - eq: 'h^2 + 6^2 = 10^2'
    op: 'Liczymy kwadraty: $6^2 = 36$, $10^2 = 100$'
  - eq: 'h^2 + 36 = 100'
    op: 'Odejmujemy $36$ od obu stron'
    why: 'Jak na wadze: zabieramy z obu stron to samo, więc równość zostaje, a po lewej zostaje samo $h^2$.'
  - eq: 'h^2 = 100 - 36 = 64'
    op: 'Pierwiastkujemy'
    why: 'Wysokość jest dodatnia, a $8 \cdot 8 = 64$.'
  - eq: 'h = 8\ \text{cm}'
    op: 'Podstawiamy podstawy i wysokość do wzoru na pole trapezu'
    why: 'Pole trapezu to połowa sumy podstaw razy wysokość, $P = \frac{a + b}{2} \cdot h$ – tyle, co pole prostokąta o boku równym średniej z podstaw.'
  - eq: 'P = \frac{22 + 10}{2} \cdot 8'
    op: 'Połowa sumy podstaw: $\frac{32}{2} = 16$'
  - eq: 'P = 16 \cdot 8'
final: 'P = 128\ \text{cm}^2'
result: 'Pole tego trapezu wynosi **$128\ \text{cm}^2$** (1 pkt za odcinek $6\ \text{cm}$, 1 pkt za wysokość $h = 8\ \text{cm}$, 1 pkt za pole).'
```

```reveal
title: 'Zadanie 11 (3 pkt) – trójkąt 30°–60°–90° z usuwaniem niewymierności'
prompt: 'W trójkącie prostokątnym o jednym z kątów ostrych równym $30^\circ$ dłuższa przyprostokątna ma długość $9\ \text{cm}$. Oblicz obwód i pole tego trójkąta.'
hint: 'Dłuższa przyprostokątna leży naprzeciw kąta $60^\circ$, więc odpowiada zapisowi $a\sqrt{3} = 9$.'
idea: 'Trójkąt prostokątny z kątem $30^\circ$ to połowa trójkąta równobocznego, więc jego boki mają proporcje $a$, $a\sqrt{3}$, $2a$, gdzie $a$ leży naprzeciw kąta $30^\circ$. Dłuższa przyprostokątna leży naprzeciw kąta $60^\circ$, czyli $a\sqrt{3} = 9$.'
parts:
  - label: 'a) krótsza przyprostokątna (1 pkt)'
    task: 'a\sqrt{3} = 9'
    steps:
      - eq: 'a\sqrt{3} = 9'
        op: 'Dzielimy obie strony przez $\sqrt{3}$'
        why: '$a\sqrt{3}$ to $a$ razy $\sqrt{3}$ – mnożenie odwracamy dzieleniem, po obu stronach równania.'
      - eq: 'a = \frac{9}{\sqrt{3}}'
        op: 'Mnożymy licznik i mianownik przez $\sqrt{3}$'
        why: 'Rozszerzanie nie zmienia wartości ułamka, a $\sqrt{3} \cdot \sqrt{3} = 3$ – w mianowniku zostaje liczba całkowita (usuwamy niewymierność).'
      - eq: 'a = \frac{9\sqrt{3}}{3}'
        op: 'Skracamy przez $3$: $9 : 3 = 3$'
    final: 'a = 3\sqrt{3}\ \text{cm}'
  - label: 'b) przeciwprostokątna i obwód (1 pkt)'
    task: 'Ob = 9 + a + c'
    steps:
      - text: 'Przeciwprostokątna jest dwa razy dłuższa od boku naprzeciw $30^\circ$:'
        eq: 'c = 2 \cdot 3\sqrt{3} = 6\sqrt{3}\ \text{cm}'
        op: 'Dodajemy trzy boki'
      - eq: 'Ob = 9 + 3\sqrt{3} + 6\sqrt{3}'
        op: 'Dodajemy wyrazy z $\sqrt{3}$'
        why: '$3\sqrt{3}$ i $6\sqrt{3}$ to $3$ i $6$ „sztuk” tej samej liczby $\sqrt{3}$ – razem $9\sqrt{3}$, tak jak $3x + 6x = 9x$. Liczby $9$ bez pierwiastka nie łączymy z nimi.'
    final: 'Ob = (9 + 9\sqrt{3})\ \text{cm}'
  - label: 'c) pole (1 pkt)'
    task: 'P = \frac{1}{2} \cdot a \cdot b'
    idea: 'Przyprostokątne są do siebie prostopadłe, więc jedna jest wysokością opuszczoną na drugą. Pole to połowa iloczynu przyprostokątnych: $3\sqrt{3}\ \text{cm}$ i $9\ \text{cm}$.'
    steps:
      - eq: 'P = \frac{1}{2} \cdot 9 \cdot 3\sqrt{3}'
        op: 'Mnożymy liczby: $9 \cdot 3 = 27$'
      - eq: 'P = \frac{27\sqrt{3}}{2}'
        op: 'Połowa z $27$ to $13{,}5$'
    final: 'P = \frac{27\sqrt{3}}{2} = 13{,}5\sqrt{3}\ \text{cm}^2'
result: 'Obwód trójkąta wynosi **$(9 + 9\sqrt{3})\ \text{cm}$**, a pole **$13{,}5\sqrt{3}\ \text{cm}^2$** (1 pkt za $a$, 1 pkt za $c$ i obwód, 1 pkt za pole).'
```

```reveal
title: 'Zadanie 12 (3 pkt) – trójkąt w układzie współrzędnych i test na kąt prosty'
prompt: 'W układzie współrzędnych dane są punkty $A = (-1, -2)$, $B = (5, -2)$ oraz $C = (2, 2)$. Oblicz obwód i pole trójkąta $ABC$, a następnie sprawdź za pomocą twierdzenia odwrotnego do twierdzenia Pitagorasa, czy ten trójkąt jest prostokątny.'
hint: 'Odcinek $AB$ jest poziomy (oba końce mają $y = -2$). Długości $AC$ i $BC$ policz z kratek!'
idea: 'Odcinek poziomy albo pionowy mierzymy różnicą współrzędnych, a ukośny – z twierdzenia Pitagorasa: jest przeciwprostokątną trójkąta, którego przyprostokątne biegną wzdłuż kratki. Na końcu twierdzenie odwrotne: trójkąt jest prostokątny tylko wtedy, gdy suma kwadratów dwóch krótszych boków równa się kwadratowi najdłuższego.'
parts:
  - label: 'a) obwód (1 pkt)'
    steps:
      - text: 'Odcinek $AB$ leży poziomo (oba końce mają $y = -2$), więc jego długość to różnica współrzędnych $x$:'
        eq: '|AB| = 5 - (-1) = 6'
        op: 'Boki $AC$ i $BC$ liczymy z twierdzenia Pitagorasa'
        why: 'Z $A(-1, -2)$ do $C(2, 2)$ idziemy $3$ kratki w prawo i $4$ w górę, a z $C$ do $B(5, -2)$ – $3$ w prawo i $4$ w dół. Te przesunięcia to przyprostokątne, a odcinek – przeciwprostokątna.'
      - eq: '\begin{aligned} |AC| &= \sqrt{3^2 + 4^2} = 5 \\ |BC| &= \sqrt{3^2 + (-4)^2} = 5 \end{aligned}'
        op: 'Dodajemy trzy boki'
    final: 'Ob = 6 + 5 + 5 = 16'
  - label: 'b) pole (1 pkt)'
    task: 'P = \frac{1}{2} \cdot a \cdot h'
    steps:
      - text: 'Podstawa $AB$ leży na prostej $y = -2$, a wierzchołek $C(2, 2)$ – na wysokości $y = 2$:'
        eq: 'h = 2 - (-2) = 4'
        op: 'Podstawiamy podstawę $6$ i wysokość $4$ do wzoru'
        why: 'Wysokość opuszczona z $C$ na poziomą podstawę jest pionowa, więc jej długość to różnica współrzędnych $y$.'
    final: 'P = \frac{1}{2} \cdot 6 \cdot 4 = 12'
  - label: 'c) czy trójkąt jest prostokątny? (1 pkt)'
    task: '5^2 + 5^2 \overset{?}{=} 6^2'
    idea: 'Twierdzenie odwrotne do twierdzenia Pitagorasa: jeśli suma kwadratów dwóch krótszych boków jest równa kwadratowi najdłuższego, trójkąt jest prostokątny, a jeśli nie – nie jest. Najdłuższy bok ma długość $6$.'
    steps:
      - eq: '5^2 + 5^2 = 50, \qquad 6^2 = 36'
        op: 'Porównujemy oba wyniki'
        why: 'Gdyby trójkąt miał kąt prosty, naprzeciw niego leżałby najdłuższy bok i obie liczby musiałyby być równe.'
    final: '50 \neq 36'
result: 'Obwód wynosi **$16$** (1 pkt), pole wynosi **$12$** (1 pkt), a ponieważ $50 \neq 36$, trójkąt $ABC$ **nie jest prostokątny** (1 pkt).'
```

## Samoocena i plan dalszych kroków

Podlicz swoje punkty z obu części (maksymalnie **18 punktów**) i sprawdź, co mówi Twój wynik:

| Zdobyte punkty | Ocena poziomu opanowania | Co warto zrobić dalej? |
| --- | --- | --- |
| **16–18 pkt** | Znakomicie! | Masz pełną swobodę w całym dziale – możesz śmiało ruszać do Rozdziału 2 o liczbie $\pi$ i kole! |
| **12–15 pkt** | Bardzo dobrze | Solidna podstawa! Zerknij tylko na te 1–2 zadania, w których zabrakło punktów, i zanotuj, czy była to pomyłka rachunkowa, czy wybór wzoru. |
| **8–11 pkt** | Dobry start, wymaga utrwalenia | Wróć do konkretnej lekcji odpowiadającej zadaniom z błędami i rozwiąż po 2 zadania z sekcji „Poćwicz w praktyce”. |
| **0–7 pkt** | Czas na spokojną powtórkę | Przerób jeszcze raz mapę rozdziału i fiszki z lekcji powtórkowej, a potem podejdź do sprawdzianu ponownie za 2 dni. |

### Gdzie wrócić po konkretny temat?

- Pomyłki w zadaniach **1, 2, 3** $\longrightarrow$ lekcja *Twierdzenie Pitagorasa: skąd się bierze a² + b² = c²?*
- Pomyłki w zadaniach **4, 5, 10, 12** $\longrightarrow$ lekcja *Pitagoras w czworokątach, trójkątach i układzie współrzędnych*
- Pomyłka w zadaniu **6** $\longrightarrow$ lekcja *Trójkąt 45°–45°–90° i przekątna kwadratu*
- Pomyłki w zadaniach **7, 8, 11** $\longrightarrow$ lekcja *Trójkąt 30°–60°–90° i wysokość trójkąta równobocznego*
- Pomyłka w zadaniu **9** $\longrightarrow$ lekcja *Pitagoras w świecie realnym: drabina, dach, ekran i najkrótsza droga*
