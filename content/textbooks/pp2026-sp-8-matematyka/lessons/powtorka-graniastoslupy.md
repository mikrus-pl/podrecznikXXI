---
title: "Powtórka: graniastosłupy proste i prawidłowe"
requirements: ["kl7-8.3.12", "kl7-8.3.14"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz wszystkie własności graniastosłupów prostych i prawidłowych w jednym miejscu,'
  - 'utrwalisz wzory na przekątne, pole powierzchni i objętość oraz przeliczanie jednostek pojemności,'
  - 'przećwiczysz zadania przekrojowe łączące bryły z twierdzeniem Pitagorasa przed sprawdzianem.'
keywords: [powtórka graniastosłupy, graniastosłup prosty, graniastosłup prawidłowy, pole powierzchni, objętość, przekątna bryły, jednostki pojemności]
---

## Mapa rozdziału – pięć filarów graniastosłupów

Zanim przystąpisz do sprawdzianu, zbierz w jednej spójnej mapie wszystko, co udało się opanować w tym rozdziale. Zobacz, jak prosto łączą się ze sobą wszystkie wzory!

```steps
title: Pięć kroków do pewności w graniastosłupach
steps:
  - icon: '1'
    title: 'Prosty kontra prawidłowy'
    text: 'Każdy graniastosłup prosty ma ściany boczne będące prostokątami. **Prawidłowy** ma dodatkowo w podstawie **wielokąt foremny** (trójkąt równoboczny, kwadrat lub sześciokąt foremny). Ma $n + 2$ ścian, $3n$ krawędzi i $2n$ wierzchołków.'
  - icon: '2'
    title: 'Trzy rodzaje przekątnych'
    text: 'Odróżniaj przekątną podstawy ($d_p$), przekątną ściany bocznej ($d_b$) oraz przekątną całej bryły ($D$). W sześcianie: $d_p = a\sqrt{2}$ i $d = a\sqrt{3}$. W prostopadłościanie: $D = \sqrt{a^2 + b^2 + c^2}$.'
  - icon: '3'
    title: 'Pole powierzchni z siatki'
    text: 'Zawsze działa uniwersalny wzór **$P_c = 2P_p + P_b$**, gdzie **$P_b = O_p \cdot H$** (obwód podstawy razy wysokość). Dla otwartego zbiornika bierzemy tylko jedną podstawę ($P_p + P_b$).'
  - icon: '4'
    title: 'Objętość i jednostki pojemności'
    text: '**$V = P_p \cdot H$** (nawet gdy graniastosłup leży na boku, jak basen z pochyłym dnem!). Zapamiętaj: $1\ \text{l} = 1\ \text{dm}^3 = 1000\ \text{cm}^3$, $1\ \text{ml} = 1\ \text{cm}^3$, $1\ \text{m}^3 = 1000\ \text{l}$.'
  - icon: '5'
    title: 'Pitagoras i kąty 30°, 45°, 60°'
    text: 'Wyjmuj z bryły płaski trójkąt prostokątny: na ścianie bocznej ($a, H, d_b$) lub w środku bryły ($d_p, H, D$ z kątem nachylenia przekątnej do podstawy).'
done: 'Mapa gotowa – czas odświeżyć wzory i przetestować swoją czujność!'
```

## Kompendium wzorów w jednej tabeli

| rodzaj graniastosłupa | pole jednej podstawy $P_p$ | pole boczne $P_b$ | objętość $V$ | ważna wskazówka |
|---|---|---|---|---|
| ogólny prosty | zależy od wielokąta | $O_p \cdot H$ | $P_p \cdot H$ | $P_c = 2P_p + P_b$ |
| prawidłowy trójkątny ($a, H$) | $\dfrac{a^2\sqrt{3}}{4}$ | $3aH$ | $\dfrac{a^2\sqrt{3}}{4} \cdot H$ | brak przekątnych bryły |
| prawidłowy czworokątny ($a, H$) | $a^2$ lub $\dfrac{d_p^2}{2}$ | $4aH$ | $a^2 H$ | $d_p = a\sqrt{2}$ |
| sześcian ($a$) | $a^2$ | $4a^2$ ($P_c = 6a^2$) | $a^3$ | $d = a\sqrt{3}$ |
| prawidłowy sześciokątny ($a, H$) | $6 \cdot \dfrac{a^2\sqrt{3}}{4} = \dfrac{3a^2\sqrt{3}}{2}$ | $6aH$ | $\dfrac{3a^2\sqrt{3}}{2} \cdot H$ | przekątne podstawy: $2a$ oraz $a\sqrt{3}$ |

```callout
kind: uwaga
title: Pięć najczęstszych błędów na sprawdzianie – uniknij ich!
text: '1) Uznawanie prostopadłościanu z podstawą prostokątną albo graniastosłupa o podstawie rombu za prawidłowy. 2) Zapominanie o **dwójce** przed $P_p$ w $P_c = 2P_p + P_b$ (albo dodawanie obu podstaw w otwartym akwarium!). 3) Mylenie przekątnej ściany bocznej z przekątną bryły. 4) Mnożenie wymiarów w różnych jednostkach (np. centymetry razy metry). 5) Dodawanie składnika z pierwiastkiem do liczby całkowitej (np. $18\sqrt{3} + 144 \neq 162\sqrt{3}$!).'
```

## Fiszki i szybkie dopasowanie

```flashcards
title: Fiszki powtórkowe – sprawdź pamięć przed sprawdzianem
cards:
  - front: 'Czym różni się graniastosłup prawidłowy od prostego?'
    back: 'Graniastosłup prawidłowy jest prosty ORAZ ma w podstawie **wielokąt foremny** (wszystkie boki równe i wszystkie kąty równe).'
  - front: 'Ile ścian, krawędzi i wierzchołków ma graniastosłup o podstawie n-kąta?'
    back: 'Ścian: $n + 2$, krawędzi: $3n$, wierzchołków: $2n$.'
  - front: 'Wzór na przekątną ściany i przekątną bryły w sześcianie o krawędzi a'
    back: 'Przekątna ściany: $d_p = a\sqrt{2}$. Przekątna bryły: $d = a\sqrt{3}$.'
  - front: 'Wzór na pole powierzchni bocznej dowolnego graniastosłupa prostego'
    back: '$P_b = O_p \cdot H$ (obwód podstawy razy wysokość bryły).'
  - front: 'Pole sześciokąta foremnego o boku a'
    back: '$P_p = 6 \cdot \frac{a^2\sqrt{3}}{4} = \frac{3a^2\sqrt{3}}{2}$ (6 przystających trójkątów równobocznych).'
  - front: 'Ile centymetrów sześciennych ma 1 litr i ile litrów ma 1 metr sześcienny?'
    back: '$1\ \text{l} = 1\ \text{dm}^3 = 1000\ \text{cm}^3$, a $1\ \text{m}^3 = 1000\ \text{l}$.'
  - front: 'Jak obliczyć pole kwadratowej podstawy, znając tylko jej przekątną dp?'
    back: 'Ze wzoru na pole rombu: $P_p = \frac{d_p^2}{2}$.'
  - front: 'Z jakich odcinków składa się trójkąt z kątem nachylenia przekątnej bryły do podstawy?'
    back: 'Przyprostokątne: przekątna podstawy ($d_p$) i wysokość ($H$). Przeciwprostokątna: przekątna bryły ($D$). Kąt leży między $D$ a $d_p$.'
```

```match
title: Połącz bryłę z jej objętością lub przekątną
pairs:
  - { left: 'Sześcian o krawędzi 4 cm – przekątna bryły', right: '$4\sqrt{3}\ \text{cm}$' }
  - { left: 'Sześcian o krawędzi 4 cm – objętość', right: '$64\ \text{cm}^3$' }
  - { left: 'Graniastosłup praw. trójkątny (a = 4 cm, H = 5 cm) – objętość', right: '$20\sqrt{3}\ \text{cm}^3$' }
  - { left: 'Prostopadłościan 3 cm × 4 cm × 12 cm – przekątna bryły', right: '$13\ \text{cm}$' }
  - { left: 'Akwarium 5 dm × 3 dm × 4 dm – pojemność w litrach', right: '$60\ \text{litrów}$' }
```

## Dwa przekrojowe zadania treningowe

```reveal
title: Zadanie treningowe 1 – sześcian od pola do przekątnej i objętości
prompt: 'Pole powierzchni całkowitej sześcianu wynosi $150\ \text{cm}^2$. Oblicz długość jego krawędzi $a$, długość przekątnej bryły $d$ oraz objętość $V$.'
hint: 'Sześcian ma $6$ jednakowych kwadratowych ścian, więc najpierw wyznacz pole jednej ściany: $a^2 = P_c : 6$.'
answer: |
  1. $6a^2 = 150 \Rightarrow a^2 = 25 \Rightarrow \mathbf{a = 5\ \text{cm}}$.
  2. Przekątna sześcianu: **$d = 5\sqrt{3}\ \text{cm}$**.
  3. Objętość: $V = 5^3 = \mathbf{125\ \text{cm}^3}$.
```

```reveal
title: Zadanie treningowe 2 – graniastosłup prosty o podstawie trapezu równoramiennego
prompt: 'Podstawą graniastosłupa prostego jest trapez równoramienny o podstawach $12\ \text{cm}$ i $6\ \text{cm}$ oraz wysokości trapezu $4\ \text{cm}$. Wysokość graniastosłupa wynosi $10\ \text{cm}$. Oblicz pole powierzchni całkowitej $P_c$ oraz objętość $V$ tej bryły.'
hint: 'Aby policzyć obwód trapezu, wyznacz najpierw długość ramienia z twierdzenia Pitagorasa (kawałek odcięty od dłuższej podstawy ma długość $\frac{12 - 6}{2} = 3\ \text{cm}$).'
answer: |
  1. **Pole podstawy (trapezu):** $P_p = \frac{(12 + 6) \cdot 4}{2} = \frac{18 \cdot 4}{2} = 36\ \text{cm}^2$.
  2. **Objętość:** $V = P_p \cdot H = 36 \cdot 10 = \mathbf{360\ \text{cm}^3}$.
  3. **Ramię trapezu $c$:** odcinek przy dłuższej podstawie wynosi $\frac{12 - 6}{2} = 3\ \text{cm}$. Z Pitagorasa: $c = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = 5\ \text{cm}$.
  4. **Obwód podstawy i pole boczne:** $O_p = 12 + 6 + 5 + 5 = 28\ \text{cm}$, więc $P_b = 28 \cdot 10 = 280\ \text{cm}^2$.
  5. **Pole całkowite:** $P_c = 2 \cdot 36 + 280 = 72 + 280 = \mathbf{352\ \text{cm}^2}$.
```

## Rozgrzewka przed sprawdzianem

```quiz
title: 'Szybka rozgrzewka: graniastosłupy (5 pytań)'
questions:
  - question: 'Ile krawędzi ma graniastosłup prawidłowy o 8 ścianach?'
    options:
      - text: '18'
        correct: true
      - text: '24'
        feedback: '8 to liczba WSZYSTKICH ścian (razem z 2 podstawami), więc podstawa ma 8 − 2 = 6 boków!'
      - text: '12'
        feedback: '12 to liczba wierzchołków tego graniastosłupa, a nie krawędzi.'
      - text: '16'
        feedback: 'Dla podstawy sześciokątnej (n = 6) mamy 3n = 18 krawędzi.'
    explanation: 'Skoro ścian jest 8 (2 podstawy i 6 ścian bocznych), podstawa jest sześciokątem. Liczba krawędzi wynosi $3 \cdot 6 = 18$.'
  - question: 'Graniastosłup prawidłowy czworokątny ma krawędź podstawy 3 cm i objętość 72 cm³. Ile wynosi jego pole powierzchni bocznej?'
    options:
      - text: '$96\ \text{cm}^2$'
        correct: true
      - text: '$114\ \text{cm}^2$'
        feedback: 'To pole całkowite ($2 \cdot 9 + 96$), a pytanie dotyczy tylko pola bocznego!'
      - text: '$24\ \text{cm}^2$'
        feedback: '$24\ \text{cm}^2$ to pole tylko jednej z czterech ścian bocznych.'
      - text: '$72\ \text{cm}^2$'
        feedback: 'Najpierw wyznacz wysokość: $H = 72 : 9 = 8\ \text{cm}$, potem policz $P_b = 4 \cdot 3 \cdot 8$.'
    explanation: 'Pole podstawy $P_p = 3^2 = 9\ \text{cm}^2$, więc wysokość $H = 72 : 9 = 8\ \text{cm}$. Pole boczne: $P_b = 4 \cdot 3 \cdot 8 = 96\ \text{cm}^2$.'
  - question: 'W graniastosłupie prawidłowym sześciokątnym krawędź podstawy ma 4 cm, a wysokość bryły 10 cm. Objętość bryły wynosi:'
    options:
      - text: '$240\sqrt{3}\ \text{cm}^3$'
        correct: true
      - text: '$40\sqrt{3}\ \text{cm}^3$'
        feedback: 'To objętość graniastosłupa trójkątnego – w sześciokącie mieści się aż 6 takich trójkątów!'
      - text: '$480\sqrt{3}\ \text{cm}^3$'
        feedback: 'Nie mnożymy podstawy przez 2 przy liczeniu objętości.'
      - text: '$240\ \text{cm}^3$'
        feedback: 'W polu sześciokąta foremnego zawsze pojawia się czynnik $\sqrt{3}$ (gdy bok jest liczbą wymierną).'
    explanation: 'Pole sześciokąta: $P_p = 6 \cdot \frac{16\sqrt{3}}{4} = 24\sqrt{3}\ \text{cm}^2$. Objętość: $V = 24\sqrt{3} \cdot 10 = 240\sqrt{3}\ \text{cm}^3$.'
  - question: 'Ile litrów wody mieści się w zbiorniku o objętości 0,25 m³?'
    options:
      - text: '250 litrów'
        correct: true
      - text: '25 litrów'
        feedback: '1 m³ to aż 1000 litrów, a nie 100 litrów.'
      - text: '2500 litrów'
        feedback: '$0{,}25 \cdot 1000 = 250$, przesuwamy przecinek o 3 miejsca w prawo.'
      - text: '2,5 litra'
        feedback: 'Sprawdź przelicznik: $1\ \text{m}^3 = 1000\ \text{dm}^3 = 1000\ \text{l}$.'
    explanation: 'Ponieważ $1\ \text{m}^3 = 1000\ \text{l}$, mamy $0{,}25 \cdot 1000 = 250\ \text{litrów}$.'
  - question: 'Przekątna ściany bocznej graniastosłupa prawidłowego czworokątnego ma 10 cm, a krawędź podstawy 6 cm. Ile wynosi wysokość bryły?'
    options:
      - text: '$8\ \text{cm}$'
        correct: true
      - text: '$4\ \text{cm}$'
        feedback: 'Nie odejmujemy $10 - 6$, tylko korzystamy z twierdzenia Pitagorasa: $H = \sqrt{10^2 - 6^2}$.'
      - text: '$2\sqrt{34}\ \text{cm}$'
        feedback: 'Przekątna ściany to przeciwprostokątna, więc odejmujemy kwadraty ($100 - 36$), a nie dodajemy.'
      - text: '$2\sqrt{7}\ \text{cm}$'
        feedback: 'Użyto przekątnej podstawy ($6\sqrt{2}$) zamiast krawędzi podstawy ($6$) – w zadaniu mowa o przekątnej ŚCIANY bocznej!'
    explanation: 'Na ścianie bocznej mamy trójkąt prostokątny o przyprostokątnych $6$ i $H$ oraz przeciwprostokątnej $10$: $H = \sqrt{100 - 36} = \sqrt{64} = 8\ \text{cm}$.'
```

## Podsumowanie

- Graniastosłup prawidłowy = graniastosłup prosty + wielokąt foremny w podstawie.
- Dwa fundamenty obliczeń: **$P_c = 2P_p + O_p \cdot H$** oraz **$V = P_p \cdot H$**.
- Gdy brakuje wysokości lub boku podstawy, rysuj na boku **płaski trójkąt prostokątny** i sięgaj po twierdzenie Pitagorasa albo trójkąty 30°–60°–90° i 45°–45°–90°.
- Zawsze sprawdzaj jednostki – zamiana na decymetry daje wynik od razu w litrach!
- Wszystko gotowe – pora na **Sprawdzian: graniastosłupy**!
