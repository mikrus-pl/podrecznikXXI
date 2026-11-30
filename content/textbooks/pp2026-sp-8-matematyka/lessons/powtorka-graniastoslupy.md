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

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: 'Przypomnij i sprawdź: jedna bryła, cztery rachunki'
caption: 'Graniastosłup prawidłowy czworokątny: $a = 4\ \text{cm}$, $H = 3\ \text{cm}$. W krokach z pytaniem wynik jest zakryty znakiem „?” – najpierw policz w zeszycie, potem przejdź dalej.'
height: 480
params: { bryla: graniastoslup, n: 4, a: 4, H: 3, jedn: cm }
controls:
  - id: trojkat
    label: Trójkąt
    type: choice
    value: '1'
    options:
      - { value: '0', label: brak }
      - { value: '1', label: '1 – na ścianie' }
      - { value: '2', label: '2 – w środku' }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 25, unit: '°' }
steps:
  - title: 'Przypomnij: przekątna ściany'
    text: 'Który trójkąt prowadzi do przekątnej ściany bocznej? Ile ona wynosi? Policz, zanim przejdziesz dalej.'
    state: { trojkat: '1', wynik: false, obrot: 25 }
  - title: 'Sprawdź: przekątna ściany'
    text: 'Trójkąt na ścianie: przyprostokątne $a = 4$ i $H = 3$. $d_b^2 = 3^2 + 4^2 = 25$, więc $d_b = 5\ \text{cm}$.'
    state: { trojkat: '1', wynik: true, obrot: 25 }
  - title: 'Przypomnij: przekątna bryły'
    text: 'Teraz trójkąt w środku bryły. Jakie są jego przyprostokątne? Ile wynosi $D$?'
    state: { trojkat: '2', wynik: false, obrot: -30 }
  - title: 'Sprawdź: przekątna bryły'
    text: 'Przyprostokątne: $H = 3$ i przekątna podstawy $d_p = 4\sqrt{2}$. $D^2 = 9 + 32 = 41$, więc $D = \sqrt{41} \approx 6{,}4\ \text{cm}$.'
    state: { trojkat: '2', wynik: true, obrot: -30 }
  - title: 'Przypomnij: pole całkowite'
    text: 'Pole podstawy i pole boczne są już policzone. Ile wynosi $P_c$? Nie zapomnij o liczbie podstaw.'
    state: { trojkat: '0', licz: pole, wynik: false, obrot: 25 }
  - title: 'Sprawdź: pole całkowite'
    text: '$P_c = 2P_p + P_b = 2 \cdot 16 + 48 = 80\ \text{cm}^2$.'
    state: { trojkat: '0', licz: pole, wynik: true, obrot: 25 }
  - title: 'Przypomnij: objętość'
    text: 'Ile wynosi objętość tej bryły? Czy podstawę liczysz raz, czy dwa razy?'
    state: { trojkat: '0', licz: objetosc, wynik: false, obrot: 25 }
  - title: 'Sprawdź: objętość'
    text: 'Podstawa tylko raz: $V = P_p \cdot H = 16 \cdot 3 = 48\ \text{cm}^3$.'
    state: { trojkat: '0', licz: objetosc, wynik: true, obrot: 25 }
parts:
  - id: trojkat
    name: Trójkąt prostokątny
    text: 'Na ścianie bocznej ($a$, $H$, $d_b$) albo w środku bryły ($d_p$, $H$, $D$).'
  - id: przekatna-sciany
    name: Przekątna ściany bocznej
    text: 'Przeciwprostokątna trójkąta o przyprostokątnych $a$ i $H$.'
  - id: przekatna-podstawy
    name: Przekątna podstawy
    text: 'W kwadracie o boku $a$ ma długość $a\sqrt{2}$.'
  - id: przekatna-bryly
    name: Przekątna bryły
    text: 'Przeciwprostokątna trójkąta o przyprostokątnych $d_p$ i $H$.'
  - id: obliczenia
    name: Rachunek
    text: 'Wzory: $P_c = 2P_p + P_b$, $V = P_p \cdot H$ i twierdzenie Pitagorasa.'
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

```scene
model: matematyka/pojemnosc-i-litry
title: 'Przypomnij i sprawdź: litry i metry sześcienne'
caption: 'Duży sześcian ma krawędź 10 razy dłuższą niż kostka. W krokach z pytaniem wynik jest zakryty znakiem „?”.'
height: 420
params: { widok: litr, etap: 4, warstwy: 10 }
controls:
  - { id: woda, label: Wlej wodę, type: toggle, value: true }
  - id: skala
    label: Kostka
    type: choice
    value: cm
    options:
      - { value: cm, label: '1 cm³' }
      - { value: dm, label: '1 dm³' }
steps:
  - title: 'Przypomnij: litr'
    text: 'Sześcian o krawędzi $1\ \text{dm}$ jest pełen wody – to $1$ litr. Ile kostek $1\ \text{cm}^3$ by się w nim zmieściło?'
    state: { woda: true, skala: cm, wynik: false }
  - title: 'Sprawdź: litr'
    text: '$10 \cdot 10 \cdot 10 = 1000$, więc $1\ \text{l} = 1\ \text{dm}^3 = 1000\ \text{cm}^3 = 1000\ \text{ml}$.'
    state: { woda: true, skala: cm, wynik: true }
  - title: 'Przypomnij: metr sześcienny'
    text: 'Teraz kostka ma krawędź $1\ \text{dm}$ i mieści $1\ \text{l}$, a duży sześcian ma krawędź $1\ \text{m}$. Ile litrów mieści $1\ \text{m}^3$?'
    state: { woda: true, skala: dm, wynik: false }
  - title: 'Sprawdź: metr sześcienny'
    text: 'Znów $10 \cdot 10 \cdot 10 = 1000$ kostek: $1\ \text{m}^3 = 1000\ \text{dm}^3 = 1000\ \text{l}$.'
    state: { woda: true, skala: dm, wynik: true }
parts:
  - id: decymetr
    name: Duży sześcian
    text: 'Krawędź $10$ razy dłuższa niż krawędź kostki, więc mieści $10 \cdot 10 \cdot 10 = 1000$ kostek.'
  - id: woda
    name: Woda
    text: 'Wypełnia duży sześcian po brzegi: $1\ \text{dm}^3 = 1\ \text{l}$, a $1\ \text{m}^3 = 1000\ \text{l}$.'
  - id: obliczenia
    name: Rachunek
    text: 'Przeliczniki pojemności: $1\ \text{ml} = 1\ \text{cm}^3$, $1\ \text{l} = 1\ \text{dm}^3$, $1\ \text{m}^3 = 1000\ \text{l}$.'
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
idea: 'Wszystko w sześcianie zależy od krawędzi $a$. Najpierw wyznaczamy ją z pola powierzchni, a potem podstawiamy do wzorów na przekątną ($d = a\sqrt{3}$) i objętość ($V = a^3$).'
parts:
  - label: 'a) Krawędź'
    task: '6a^2 = 150'
    idea: 'Sześcian ma $6$ jednakowych kwadratowych ścian, każda o polu $a^2$, więc $P_c = 6a^2$. Z równania wyznaczamy najpierw pole jednej ściany, a potem jej bok.'
    steps:
      - eq: '6a^2 = 150'
        op: 'Dzielimy obie strony przez $6$'
        why: 'Sześć jednakowych ścian ma razem $150\ \text{cm}^2$, więc jedna ma sześć razy mniej: $150 : 6 = 25$.'
      - eq: 'a^2 = 25'
        op: 'Szukamy dodatniej liczby, której kwadrat to $25$'
        why: 'Ściana to kwadrat o polu $25\ \text{cm}^2$, a $5 \cdot 5 = 25$. Krawędź jest długością, więc jest dodatnia.'
      - eq: 'a = 5\ \text{cm}'
    final: 'a = 5\ \text{cm}'
  - label: 'b) Przekątna bryły'
    task: 'd = a\sqrt{3}'
    idea: 'Skąd $a\sqrt{3}$? Z twierdzenia Pitagorasa przekątna ściany ma długość $a\sqrt{2}$. Przekątna bryły jest przeciwprostokątną trójkąta o przyprostokątnych $a\sqrt{2}$ (przekątna podstawy) i $a$ (pionowa krawędź), więc $d^2 = 2a^2 + a^2 = 3a^2$. Podstawiamy $a = 5\ \text{cm}$.'
    final: 'd = 5\sqrt{3}\ \text{cm}'
  - label: 'c) Objętość'
    task: 'V = a^3'
    idea: 'Objętość sześcianu to krawędź razy krawędź razy krawędź – tyle sześcianików o krawędzi $1\ \text{cm}$ mieści się w bryle.'
    final: 'V = 5^3 = 125\ \text{cm}^3'
result: 'Krawędź sześcianu ma długość **$5\ \text{cm}$**, przekątna bryły wynosi **$5\sqrt{3}\ \text{cm}$**, a objętość to **$125\ \text{cm}^3$**.'
```

```reveal
title: Zadanie treningowe 2 – graniastosłup prosty o podstawie trapezu równoramiennego
prompt: 'Podstawą graniastosłupa prostego jest trapez równoramienny o podstawach $12\ \text{cm}$ i $6\ \text{cm}$ oraz wysokości trapezu $4\ \text{cm}$. Wysokość graniastosłupa wynosi $10\ \text{cm}$. Oblicz pole powierzchni całkowitej $P_c$ oraz objętość $V$ tej bryły.'
hint: 'Aby policzyć obwód trapezu, wyznacz najpierw długość ramienia z twierdzenia Pitagorasa (kawałek odcięty od dłuższej podstawy ma długość $\frac{12 - 6}{2} = 3\ \text{cm}$).'
idea: 'Oba wzory zaczynają się od podstawy: $V = P_p \cdot H$ oraz $P_c = 2P_p + P_b$, gdzie $P_b = O_p \cdot H$. Do obwodu trapezu brakuje ramienia – wyznaczymy je z twierdzenia Pitagorasa.'
parts:
  - label: 'a) Pole podstawy'
    task: 'P_p = \frac{(a + b) \cdot h}{2}'
    idea: 'Pole trapezu to połowa iloczynu sumy podstaw i wysokości: dwa jednakowe trapezy (jeden obrócony) składają się w równoległobok o podstawie $a + b$.'
    steps:
      - eq: 'P_p = \frac{(12 + 6) \cdot 4}{2}'
        op: 'Najpierw nawias: $12 + 6 = 18$, potem $18 : 2 = 9$'
        why: 'Kolejność mnożenia i dzielenia możemy zmienić: $\frac{18 \cdot 4}{2} = \frac{18}{2} \cdot 4$. Dzielimy wcześniej, żeby mnożyć mniejsze liczby.'
      - eq: 'P_p = 9 \cdot 4 = 36\ \text{cm}^2'
    final: 'P_p = 36\ \text{cm}^2'
  - label: 'b) Objętość'
    task: 'V = P_p \cdot H'
    idea: 'Graniastosłup to podstawa ułożona warstwami na wysokość $H$: każda warstwa grubości $1\ \text{cm}$ ma objętość $36\ \text{cm}^3$, a warstw jest $10$.'
    final: 'V = 36 \cdot 10 = 360\ \text{cm}^3'
  - label: 'c) Ramię trapezu'
    task: 'c = \sqrt{x^2 + h^2}'
    idea: 'Dwie wysokości trapezu równoramiennego odcinają przy dłuższej podstawie dwa jednakowe trójkąty prostokątne. W każdym z nich ramię $c$ jest przeciwprostokątną, a przyprostokątne to wysokość $h = 4\ \text{cm}$ i odcięty kawałek podstawy $x$.'
    steps:
      - eq: 'x = \frac{12 - 6}{2} = 3\ \text{cm}'
        op: 'Stosujemy twierdzenie Pitagorasa dla przyprostokątnych $3\ \text{cm}$ i $4\ \text{cm}$'
        why: 'Dłuższa podstawa wystaje poza krótszą o $12 - 6 = 6\ \text{cm}$, a w trapezie równoramiennym ten nadmiar rozkłada się po równo na obie strony.'
      - eq: 'c = \sqrt{3^2 + 4^2}'
        op: 'Dodajemy kwadraty: $9 + 16 = 25$'
        why: 'Z twierdzenia Pitagorasa $c^2 = 3^2 + 4^2$, więc $c$ to pierwiastek z sumy kwadratów. Uwaga: $\sqrt{3^2 + 4^2}$ to nie $3 + 4$ – pierwiastek nie rozdziela się na składniki sumy.'
      - eq: 'c = \sqrt{25} = 5\ \text{cm}'
    final: 'c = 5\ \text{cm}'
  - label: 'd) Pole powierzchni całkowitej'
    task: 'P_c = 2P_p + P_b'
    idea: 'Ściany boczne po rozłożeniu tworzą prostokąt $O_p \times H$, więc $P_b = O_p \cdot H$. Obwód trapezu to suma czterech boków (dwa ramiona po $5\ \text{cm}$). Graniastosłup ma dwie podstawy – dolną i górną.'
    steps:
      - eq: 'O_p = 12 + 6 + 5 + 5 = 28\ \text{cm}'
        op: 'Mnożymy obwód przez wysokość bryły'
      - eq: 'P_b = 28 \cdot 10 = 280\ \text{cm}^2'
        op: 'Dodajemy dwie podstawy z punktu a)'
      - eq: 'P_c = 2 \cdot 36 + 280 = 72 + 280 = 352\ \text{cm}^2'
    final: 'P_c = 352\ \text{cm}^2'
result: 'Pole powierzchni całkowitej graniastosłupa wynosi **$352\ \text{cm}^2$**, a jego objętość to **$360\ \text{cm}^3$**.'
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
    explanation: |
      Najpierw obliczamy pole kwadratowej podstawy:

      $$
      P_p = 3^2 = 9\ \text{cm}^2
      $$

      Z objętości wyznaczamy wysokość bryły:

      $$
      H = 72 : 9 = 8\ \text{cm}
      $$

      Obliczamy pole czterech ścian bocznych:

      $$
      P_b = 4 \cdot 3 \cdot 8 = 96\ \text{cm}^2
      $$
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
    explanation: |
      Podstawa składa się z $6$ trójkątów równobocznych o boku $4\ \text{cm}$:

      $$
      P_p = 6 \cdot \frac{4^2\sqrt{3}}{4} = 24\sqrt{3}\ \text{cm}^2
      $$

      Mnożymy pole podstawy przez wysokość bryły ($10\ \text{cm}$):

      $$
      V = 24\sqrt{3} \cdot 10 = 240\sqrt{3}\ \text{cm}^3
      $$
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
    explanation: |
      Na ścianie bocznej mamy trójkąt prostokątny o przyprostokątnych $6\ \text{cm}$ i $H$ oraz przeciwprostokątnej $10\ \text{cm}$:

      $$
      H = \sqrt{10^2 - 6^2}
      $$

      $$
      H = \sqrt{100 - 36} = \sqrt{64}
      $$

      $$
      H = 8\ \text{cm}
      $$
```

## Podsumowanie

- Graniastosłup prawidłowy = graniastosłup prosty + wielokąt foremny w podstawie.
- Dwa fundamenty obliczeń: **$P_c = 2P_p + O_p \cdot H$** oraz **$V = P_p \cdot H$**.
- Gdy brakuje wysokości lub boku podstawy, rysuj na boku **płaski trójkąt prostokątny** i sięgaj po twierdzenie Pitagorasa albo trójkąty 30°–60°–90° i 45°–45°–90°.
- Zawsze sprawdzaj jednostki – zamiana na decymetry daje wynik od razu w litrach!
- Wszystko gotowe – pora na **Sprawdzian: graniastosłupy**!
