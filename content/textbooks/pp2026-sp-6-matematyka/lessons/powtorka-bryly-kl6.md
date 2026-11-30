---
title: 'Powtórka: bryły, siatki, pola i objętość'
requirements: ["kl4-6.4.18", "kl4-6.4.19", "kl4-6.4.20", "kl4-6.4.21", "kl4-6.4.22"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz własności graniastosłupów, ostrosłupów i brył obrotowych,'
  - 'odróżnisz poprawną siatkę bryły od błędnej oraz dobierzesz wymiary jej ścian,'
  - 'bezbłędnie odróżnisz pole powierzchni ($P_c$) od objętości ($V$) i ich jednostki,'
  - 'przećwiczysz zadania z malowania, sklejania, brył złożonych oraz przeliczania litrów.'
keywords: [powtórka, geometria przestrzenna, graniastosłup, ostrosłup, siatka, pole powierzchni, objętość, litry]
---

## Wielka mapa rozdziału 7 – wszystko w jednym miejscu

Przed Tobą sprawdzian z geometrii przestrzennej. Zamiast kartkować wszystkie lekcje osobno, spójrz na dwie zwięzłe tablice, które zbierają cały rozdział w jedną całość – a potem sprawdź się na fiszkach i czterech zadaniach treningowych!

### 1. Rodziny brył i zliczanie elementów (n-kąt w podstawie)

| Bryła | Podstawy | Ściany boczne | Wierzchołki $W$ | Krawędzie $K$ | Ściany $S$ |
|---|---|---|---:|---:|---:|
| Graniastosłup prosty | $2$ równoległe $n$-kąty | $n$ prostokątów | $2n$ | $3n$ | $n + 2$ |
| Ostrosłup | $1$ wielokąt ($n$-kąt) | $n$ trójkątów | $n + 1$ | $2n$ | $n + 1$ |
| Walec (bryła obrotowa) | $2$ identyczne koła | powierzchnia zakrzywiona | brak | brak | – |
| Stożek (bryła obrotowa) | $1$ koło | powierzchnia zakrzywiona | $1$ (czubek) | brak | – |
| Kula (bryła obrotowa) | brak | cała powierzchnia (sfera) | brak | brak | – |

```scene
model: matematyka/graniastoslup-czy-ostroslup
title: Przypomnij i sprawdź – komplety elementów
caption: W krokach „Sprawdź” licznik jest schowany – najpierw policz w myślach, potem przejdź dalej.
height: 460
controls:
  - id: rodzaj
    label: Bryła
    type: choice
    value: graniastoslup
    options:
      - { value: graniastoslup, label: graniastosłup }
      - { value: ostroslup, label: ostrosłup }
  - { id: n, label: Boki podstawy, type: slider, min: 3, max: 5, step: 1, value: 3 }
  - { id: rozloz, label: Rozłóż na siatkę, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
steps:
  - title: Przypomnij – graniastosłup
    text: 'Graniastosłup trójkątny: ściany $2 + 3 = 5$, krawędzie $3 + 3 + 3 = 9$, wierzchołki $3 + 3 = 6$. Dla $n$-kąta: $n + 2$, $3n$, $2n$.'
    state: { rodzaj: graniastoslup, n: 3, rozloz: 0, liczniki: true, licz: brak, euler: false }
  - title: Sprawdź – ostrosłup
    text: Ostrosłup czworokątny. Ile ma krawędzi, a ile wierzchołków? Policz kompletami, zanim przejdziesz dalej.
    state: { rodzaj: ostroslup, n: 4, rozloz: 0, liczniki: false, licz: brak, euler: false }
  - title: Odpowiedź
    text: 'Krawędzie: $4$ w podstawie i $4$ boczne – razem $8$. Wierzchołki: $4$ w podstawie i czubek – razem $5$.'
    state: { rodzaj: ostroslup, n: 4, rozloz: 0, liczniki: true, licz: krawedzie, euler: false }
  - title: Sprawdź – graniastosłup pięciokątny
    text: Ile ścian ma graniastosłup pięciokątny? Sprawdź wynik liczbą Eulera W + Ś − K.
    state: { rodzaj: graniastoslup, n: 5, rozloz: 0, liczniki: false, licz: brak, euler: false }
  - title: Odpowiedź
    text: 'Ściany: $2 + 5 = 7$. Krawędzi jest $15$, wierzchołków $10$, więc $10 + 7 - 15 = 2$ – zgadza się.'
    state: { rodzaj: graniastoslup, n: 5, rozloz: 0, liczniki: true, licz: sciany, euler: true }
  - title: Przypomnij – siatki
    text: Graniastosłup rozkłada się w pasek ścian bocznych z podstawami po przeciwnych stronach paska.
    state: { rodzaj: graniastoslup, n: 3, rozloz: 100, liczniki: true, licz: brak, euler: false }
  - title: Sprawdź – siatka ostrosłupa
    text: Jak wygląda siatka ostrosłupa czworokątnego? Wyobraź ją sobie, a potem przesuń suwak „Rozłóż na siatkę”.
    state: { rodzaj: ostroslup, n: 4, rozloz: 0, liczniki: true, licz: brak, euler: false }
parts:
  - id: podstawy
    name: Podstawy
    text: 'Dwie w graniastosłupie, jedna w ostrosłupie. Kształt podstawy daje bryle nazwę.'
  - id: sciany-boczne
    name: Ściany boczne
    text: 'Zawsze $n$: prostokąty w graniastosłupie prostym, trójkąty w ostrosłupie.'
  - id: krawedzie
    name: Krawędzie
    text: 'Graniastosłup: $n + n + n = 3n$. Ostrosłup: $n + n = 2n$.'
  - id: wierzcholki
    name: Wierzchołki
    text: 'Graniastosłup: $n + n = 2n$. Ostrosłup: $n + 1$.'
```

### 2. Długość krawędzi, pole powierzchni i objętość

| Wielkość | Co mierzy w życiu? | Sześcian (krawędź $a$) | Prostopadłościan ($a, b, c$) | Jednostki i skok |
|---|---|---|---|---|
| Suma krawędzi | drut na szkielet bryły | $12a$ | $4a + 4b + 4c$ | $\text{cm}, \text{dm}, \text{m}$ (co $10$) |
| Pole powierzchni $P_c$ | papier do owinięcia, farba, szkło | $6a^2$ | $2ab + 2ac + 2bc$ | $\text{cm}^2, \text{dm}^2, \text{m}^2$ (co $100$) |
| Objętość $V$ | pojemność w środku, woda, beton | $a^3$ | $a \cdot b \cdot c$ | $\text{cm}^3\ (\text{ml}), \text{dm}^3\ (\text{l}), \text{m}^3$ (co $1000$) |

```scene
model: matematyka/pudelko-powierzchnia
title: Przypomnij i sprawdź – ile ścian liczymy?
caption: Pytanie pojawia się w jednym kroku, odpowiedź w następnym. Wymiary możesz zmieniać suwakami.
height: 460
controls:
  - { id: rozloz, label: Rozłóż pudełko, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: wieczko, label: Wieczko, type: toggle, value: true }
  - { id: a, label: Długość, type: slider, min: 2, max: 12, step: 1, value: 10, unit: cm }
  - { id: b, label: Szerokość, type: slider, min: 2, max: 10, step: 1, value: 6, unit: cm }
  - { id: c, label: Wysokość, type: slider, min: 2, max: 10, step: 1, value: 4, unit: cm }
steps:
  - title: Przypomnij – trzy pary ścian
    text: 'Zamknięte pudełko $10\ \text{cm} \times 6\ \text{cm} \times 4\ \text{cm}$: trzy pary jednakowych ścian, razem $120 + 80 + 48 = 248\ \text{cm}^2$.'
    state: { rozloz: 100, wieczko: true, szescian: false, a: 10, b: 6, c: 4 }
  - title: Sprawdź – pudełko bez wieczka
    text: Zdejmujemy wieczko. Ile ścian zostaje i ile centymetrów kwadratowych kartonu wystarczy teraz? Policz, zanim przejdziesz dalej.
    state: { rozloz: 100, wieczko: true, szescian: false, a: 10, b: 6, c: 4 }
  - title: Odpowiedź
    text: 'Zostaje $5$ ścian: dno liczymy raz. $60 + 80 + 48 = 188\ \text{cm}^2$.'
    state: { rozloz: 100, wieczko: false, szescian: false, a: 10, b: 6, c: 4 }
  - title: Sprawdź – sześcian
    text: 'Jakie pole powierzchni ma zamknięty sześcian o krawędzi $3\ \text{cm}$?'
    state: { rozloz: 100, wieczko: false, szescian: false, a: 10, b: 6, c: 4 }
  - title: Odpowiedź
    text: 'Sześć jednakowych kwadratów: $6 \cdot 3 \cdot 3 = 6 \cdot 9 = 54\ \text{cm}^2$. To pole (jednostki kwadratowe), a nie objętość.'
    state: { rozloz: 100, wieczko: true, szescian: true, a: 3 }
  - title: Pole czy objętość?
    text: 'Karton, farba, szkło – liczysz **pole** ścian ($\text{cm}^2$). Woda, piasek, kosteczki w środku – liczysz **objętość** ($\text{cm}^3$, litry).'
    state: { rozloz: 0, wieczko: true, szescian: false, a: 10, b: 6, c: 4 }
parts:
  - id: podstawy
    name: Dół i góra
    text: 'Para $a \times b$. Bez wieczka liczy się tylko raz.'
  - id: przod-tyl
    name: Przód i tył
    text: 'Para $a \times c$.'
  - id: boki
    name: Lewy i prawy bok
    text: 'Para $b \times c$.'
  - id: wymiary
    name: Wymiary
    text: Przed liczeniem zamień wszystkie krawędzie na tę samą jednostkę.
```

```callout
kind: uwaga
title: Trzy pułapki, w które najłatwiej wpaść na sprawdzianie
text: |-
  1. **Mylenie pola z objętością:** jeśli w zadaniu pytają o ilość **szkła, kartonu lub farby**, liczysz **pole powierzchni** (jednostki kwadratowe!). Jeśli pytają o ilość **wody, piasku lub kosteczek w środku**, liczysz **objętość** (jednostki sześcienne lub litry!).
  2. **Brakujące ściany:** otwarte pudełko i akwarium bez pokrywy mają tylko **$5$ ścian** (bez góry), a pokój bez podłogi i sufitu ma **$4$ ściany**!
  3. **Różne jednostki:** nigdy nie mnóż centymetrów przez decymetry bez wcześniejszej zamiany!
```

## Rozgrzewka pamięciowa – fiszki i dopasowania

```flashcards
title: Szybka powtórka kluczowych faktów z rozdziału 7
cards:
  - { front: 'Ile wierzchołków, krawędzi i ścian ma graniastosłup sześciokątny?', back: '$W = 12$, $K = 18$, $S = 8$ (bo $2n, 3n, n+2$ dla $n = 6$)' }
  - { front: 'Ile wierzchołków, krawędzi i ścian ma ostrosłup pięciokątny?', back: '$W = 6$, $K = 10$, $S = 6$ (bo $n+1, 2n, n+1$ dla $n = 5$)' }
  - { front: 'Jakie trzy układy w siatce sześcianu na pewno są błędne?', back: 'Blok $2 \times 2$, pięć kwadratów w jednym rzędzie oraz obie podstawy po tej samej stronie paska $4$ ścian' }
  - { front: 'Ile litrów mieści $1\ \text{m}^3$, a ile mililitrów mieści $1\ \text{dm}^3$?', back: '$1\ \text{m}^3 = 1000\ \text{l}$, a $1\ \text{dm}^3 = 1\ \text{l} = 1000\ \text{ml} = 1000\ \text{cm}^3$' }
  - { front: 'Jak zmieni się objętość sześcianu, gdy podwoisz jego krawędź?', back: 'Wzrośnie $2 \cdot 2 \cdot 2 = 8$ razy (a pole powierzchni wzrośnie $2 \cdot 2 = 4$ razy!)' }
```

```match
title: Połącz pytanie z zadania z właściwą metodą obliczeń
pairs:
  - { left: 'Ile metrów listewki potrzeba na szkielet prostopadłościanu?', right: 'Suma krawędzi: $4a + 4b + 4c$' }
  - { left: 'Ile $\text{m}^2$ kartonu potrzeba na zamknięte pudełko?', right: 'Pole całkowite: $2ab + 2ac + 2bc$' }
  - { left: 'Ile $\text{dm}^2$ szkła potrzeba na otwarte akwarium?', right: 'Dno + ściany boczne: $ab + 2ac + 2bc$' }
  - { left: 'Ile litrów wody zmieści się w prostopadłościennym zbiorniku?', right: 'Objętość w $\text{dm}^3$: $a \cdot b \cdot c$' }
```

## Cztery zadania treningowe – po jednym z każdego działu

```reveal
title: Trening 1 – detektyw wielościanów
prompt: 'Pewien graniastosłup ma dokładnie $18$ krawędzi. Pewien ostrosłup ma tyle samo wierzchołków, ile ten graniastosłup ma wszystkich ścian. Jakie wielokąty są podstawami obu tych brył?'
hint: 'Najpierw ze wzoru $3n = 18$ wyznacz podstawę graniastosłupa i liczbę jego ścian ($n + 2$). Potem porównaj to z liczbą wierzchołków ostrosłupa ($m + 1$).'
steps:
  - label: 'Krok 1 – Podstawa graniastosłupa'
    eq: '3n = 18'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Graniastosłup o $n$-kącie w podstawie ma $3n$ krawędzi ($n$ dolnych, $n$ górnych i $n$ bocznych).'
  - eq: 'n = 6'
    note: 'Podstawą graniastosłupa jest **sześciokąt**.'
    op: 'Obliczamy liczbę wszystkich ścian tego graniastosłupa ($n + 2$)'
    why: 'Graniastosłup sześciokątny ma $6$ ścian bocznych i $2$ podstawy.'
  - label: 'Krok 2 – Liczba ścian graniastosłupa'
    eq: 'S = 6 + 2 = 8'
    op: 'Zapisujemy równanie na liczbę wierzchołków ostrosłupa ($m + 1 = 8$)'
    why: 'Ostrosłup o $m$-kącie w podstawie ma $m$ wierzchołków w podstawie i $1$ wierzchołek na czubku.'
  - label: 'Krok 3 – Podstawa ostrosłupa'
    eq: 'm + 1 = 8'
    op: 'Odejmujemy $1$ od obu stron'
    why: 'Odejmujemy wierzchołek główny (czubek), aby poznać liczbę wierzchołków w podstawie.'
  - eq: 'm = 7'
    note: 'Podstawą ostrosłupa jest **siedmiokąt**.'
result: 'Podstawą graniastosłupa jest **sześciokąt**, a podstawą ostrosłupa – **siedmiokąt**.'
```

```reveal
title: Trening 2 – od obwodu siatki sześcianu do jego pola i objętości
prompt: 'Wycięta z kartonu siatka pewnego sześcianu ma obwód zewnętrzny równy $56\ \text{cm}$. Po sklejeniu powstała zamknięta kostka. Oblicz długość krawędzi, pole powierzchni całkowitej i objętość tej kostki.'
hint: 'Przypomnij sobie z laboratorium: każda poprawna siatka sześcianu ma dokładnie $14$ krawędzi zewnętrznych!'
steps:
  - label: 'Krok 1 – Długość krawędzi sześcianu'
    eq: 'a = 56 : 14 = 4\ \text{cm}'
    op: 'Wstawiamy $a = 4\ \text{cm}$ do wzoru na pole powierzchni całkowitej ($P_c = 6a^2$)'
    why: 'Każda siatka sześcianu ma $14$ odcinków na brzegu. Gdy znamy długość krawędzi, możemy policzyć pole i objętość.'
  - label: 'Krok 2 – Pole powierzchni całkowitej'
    eq: 'P_c = 6 \cdot 4^2'
    op: 'Najpierw obliczamy $4^2 = 16$, a potem mnożymy przez $6$'
    why: 'Jedna ściana ma pole $16\ \text{cm}^2$, a sześcian składa się z $6$ takich kwadratów.'
  - eq: 'P_c = 6 \cdot 16 = 96\ \text{cm}^2'
    op: 'Obliczamy objętość ze wzoru $V = a^3$'
    why: 'Objętość sześcianu to iloczyn trzech jednakowych wymiarów: $a \cdot a \cdot a$.'
  - label: 'Krok 3 – Objętość kostki'
    eq: 'V = 4^3 = 4 \cdot 4 \cdot 4'
    op: 'Wykonujemy mnożenie'
    why: 'Najpierw $4 \cdot 4 = 16$, a następnie $16 \cdot 4 = 64$.'
  - eq: 'V = 64\ \text{cm}^3'
result: 'Kostka ma krawędź **$4\ \text{cm}$**, pole powierzchni całkowitej **$96\ \text{cm}^2$** oraz objętość **$64\ \text{cm}^3$**.'
```

```reveal
title: Trening 3 – otwarta skrzynia na zabawki
prompt: 'Stolarz zbudował ze sklejki otwartą skrzynię (bez pokrywy) o długości $80\ \text{cm}$, szerokości $50\ \text{cm}$ i wysokości $40\ \text{cm}$. Ile decymetrów kwadratowych sklejki zużyto na dno i cztery ściany boczne skrzyni?'
hint: 'Zamień wymiary na decymetry ($8\ \text{dm}$, $5\ \text{dm}$, $4\ \text{dm}$) i pamiętaj, że skrzynia nie ma górnej pokrywy!'
steps:
  - label: 'Krok 1 – Zamiana wymiarów na decymetry'
    eq: 'a = 8\ \text{dm}, \qquad b = 5\ \text{dm}, \qquad c = 4\ \text{dm}'
    op: 'Obliczamy pole dna ($a \cdot b$)'
    why: 'Pytanie dotyczy decymetrów kwadratowych, a otwarta skrzynia ma tylko jedną podstawę (dno).'
  - label: 'Krok 2 – Pole dna'
    eq: 'P_{\text{dna}} = 8 \cdot 5 = 40\ \text{dm}^2'
    op: 'Obliczamy pole czterech ścian bocznych'
    why: 'Mamy dwie ściany o wymiarach $8\ \text{dm} \times 4\ \text{dm}$ oraz dwie o wymiarach $5\ \text{dm} \times 4\ \text{dm}$.'
  - label: 'Krok 3 – Pola ścian bocznych'
    eq: 'P_{\text{boczne}} = 2 \cdot (8 \cdot 4) + 2 \cdot (5 \cdot 4)'
    op: 'Obliczamy oba iloczyny i dodajemy'
    why: 'Dłuższe ściany dają $2 \cdot 32 = 64\ \text{dm}^2$, a krótsze $2 \cdot 20 = 40\ \text{dm}^2$.'
  - eq: 'P_{\text{boczne}} = 64 + 40 = 104\ \text{dm}^2'
    op: 'Dodajemy pole dna i ścian bocznych'
    why: 'Sumujemy wszystkie pięć ścian skrzyni.'
  - label: 'Krok 4 – Łączne zużycie sklejki'
    eq: 'P = 40 + 104 = 144\ \text{dm}^2'
result: 'Na zbudowanie otwartej skrzyni zużyto **$144\ \text{dm}^2$** sklejki.'
```

```reveal
title: Trening 4 – dwuczęściowy zbiornik na deszczówkę
prompt: 'Zbiornik na deszczówkę składa się z dolnego prostopadłościanu o wymiarach $1\ \text{m} \times 1\ \text{m} \times 0{,}8\ \text{m}$ oraz stojącej na nim mniejszej nadstawki o wymiarach $0{,}5\ \text{m} \times 0{,}5\ \text{m} \times 0{,}4\ \text{m}$. Ile litrów wody mieści cały zbiornik?'
hint: 'Oblicz osobno objętość dolnej i górnej części w metrach sześciennych, dodaj je, a wynik pomnóż przez $1000$.'
steps:
  - label: 'Krok 1 – Objętość dolnej części'
    eq: 'V_1 = 1 \cdot 1 \cdot 0{,}8 = 0{,}8\ \text{m}^3'
    op: 'Obliczamy objętość górnej nadstawki ($V_2$)'
    why: 'Dzielimy bryłę złożoną na dwa prostopadłościany i liczymy objętość każdego z osobna.'
  - label: 'Krok 2 – Objętość górnej nadstawki'
    eq: 'V_2 = 0{,}5 \cdot 0{,}5 \cdot 0{,}4'
    op: 'Mnożymy kolejno: najpierw $0{,}5 \cdot 0{,}5 = 0{,}25$, potem razy $0{,}4$'
    why: 'Ćwierć z $0{,}4$ to dokładnie $0{,}1$.'
  - eq: 'V_2 = 0{,}25 \cdot 0{,}4 = 0{,}1\ \text{m}^3'
    op: 'Dodajemy objętości obu części'
    why: 'Łączna objętość zbiornika to suma objętości dolnej części i nadstawki.'
  - label: 'Krok 3 – Łączna objętość w metrach sześciennych'
    eq: 'V = 0{,}8 + 0{,}1 = 0{,}9\ \text{m}^3'
    op: 'Zamieniamy metry sześcienne na litry (mnożymy przez $1000$)'
    why: 'Jeden metr sześcienny mieści dokładnie $1000$ litrów ($1\ \text{m}^3 = 1000\ \text{l}$).'
  - label: 'Krok 4 – Pojemność w litrach'
    eq: '0{,}9 \cdot 1000 = 900\ \text{l}'
result: 'Cały zbiornik mieści **$900$ litrów** wody.'
```

## Sprawdź się

```quiz
title: Mini-test powtórkowy przed sprawdzianem
questions:
  - question: 'Suma długości wszystkich krawędzi pewnego sześcianu wynosi $72\ \text{cm}$. Jaka jest objętość tego sześcianu?'
    options:
      - text: '$216\ \text{cm}^3$'
        correct: true
      - text: '$6\ \text{cm}^3$'
        feedback: '$6\ \text{cm}$ to długość jednej krawędzi! Objętość to $a^3 = 6 \cdot 6 \cdot 6$.'
      - text: '$36\ \text{cm}^3$'
        feedback: '$36\ \text{cm}^2$ to pole jednej ściany, a objętość to $6^3 = 216\ \text{cm}^3$.'
      - text: '$1728\ \text{cm}^3$'
        feedback: 'Sześcian ma $12$ krawędzi (a nie $6$), więc $a = 72 : 12 = 6\ \text{cm}$.'
    explanation: |
      Sześcian ma $12$ równych krawędzi, więc długość jednej krawędzi wynosi:

      $$
      a = 72 : 12 = 6\ \text{cm}
      $$

      Objętość sześcianu to:

      $$
      V = 6^3 = 216\ \text{cm}^3
      $$
  - question: 'Pewien ostrosłup ma dokładnie $14$ krawędzi. Ile ma wszystkich ścian (łącznie z podstawą)?'
    options:
      - text: '$8$'
        correct: true
      - text: '$7$'
        feedback: '$7$ to liczba boków podstawy (i ścian bocznych). Dodaj jeszcze samą podstawę!'
      - text: '$9$'
        feedback: 'Ostrosłup ma tylko jedną podstawę, więc $S = n + 1 = 8$ (nie $n + 2$).'
      - text: '$15$'
    explanation: |
      Ostrosłup o $n$-kącie w podstawie ma $2n$ krawędzi:

      $$
      2n = 14
      $$

      $$
      n = 7
      $$

      W podstawie jest siedmiokąt, więc wszystkich ścian jest:

      $$
      S = 7 + 1 = 8
      $$
  - question: 'Który łańcuch przeliczeń jest w całości poprawny?'
    options:
      - text: '$4\ \text{dm}^3 = 4\ \text{l} = 4000\ \text{cm}^3$'
        correct: true
      - text: '$4\ \text{dm}^3 = 40\ \text{l} = 4000\ \text{cm}^3$'
        feedback: '$1\ \text{dm}^3$ to dokładnie $1\ \text{l}$, więc $4\ \text{dm}^3 = 4\ \text{l}$!'
      - text: '$4\ \text{dm}^3 = 4\ \text{l} = 400\ \text{cm}^3$'
        feedback: 'Między $\text{dm}^3$ a $\text{cm}^3$ mnożnik wynosi $1000$, nie $100$!'
      - text: '$4\ \text{m}^3 = 400\ \text{l} = 400\ \text{dm}^3$'
        feedback: 'Jeden metr sześcienny to $1000$ litrów, więc $4\ \text{m}^3 = 4000\ \text{l}$.'
    explanation: |
      Jeden decymetr sześcienny to jeden litr, czyli $1000\ \text{cm}^3$:

      $$
      4\ \text{dm}^3 = 4\ \text{l}
      $$

      $$
      4\ \text{dm}^3 = 4 \cdot 1000\ \text{cm}^3 = 4000\ \text{cm}^3
      $$
  - question: 'Jak zmieni się objętość sześcianu, jeśli każdą jego krawędź zwiększymy $2$ razy?'
    options:
      - text: 'Wzrośnie $8$ razy'
        correct: true
      - text: 'Wzrośnie $2$ razy'
        feedback: 'Wszystkie trzy wymiary (długość, szerokość i wysokość) rosną $2$ razy: $2 \cdot 2 \cdot 2 = 8$!'
      - text: 'Wzrośnie $4$ razy'
        feedback: '$4$ razy rośnie pole powierzchni ($2 \cdot 2$), a objętość rośnie $2 \cdot 2 \cdot 2 = 8$ razy!'
      - text: 'Wzrośnie $6$ razy'
    explanation: |
      Jeśli krawędź zmieni się z $a$ na $2a$, to nowa objętość wynosi:

      $$
      V_{\text{nowa}} = (2a) \cdot (2a) \cdot (2a) = 8a^3
      $$

      Objętość wzrośnie dokładnie $8$ razy.
  - question: 'Prostopadłościan ma objętość $90\ \text{cm}^3$, długość $6\ \text{cm}$ i szerokość $5\ \text{cm}$. Ile wynosi jego wysokość?'
    options:
      - text: '$3\ \text{cm}$'
        correct: true
      - text: '$15\ \text{cm}$'
        feedback: 'Najpierw pomnóż $6 \cdot 5 = 30\ \text{cm}^2$ (pole podstawy), a potem podziel $90 : 30$.'
      - text: '$6\ \text{cm}$'
      - text: '$18\ \text{cm}$'
    explanation: |
      Wstawiamy dane do wzoru na objętość prostopadłościanu:

      $$
      6 \cdot 5 \cdot c = 90
      $$

      $$
      30 \cdot c = 90
      $$

      Dzielimy obie strony przez $30$:

      $$
      c = 3\ \text{cm}
      $$
```

## Podsumowanie

- Zawsze zaczynaj zadanie od sprawdzenia, **co** dokładnie liczysz: długość krawędzi (cm), powierzchnię ścian (cm²) czy pojemność wnętrza (cm³ / litry).
- Dla graniastosłupa $n$-kątnego zapamiętaj trójkę **$(2n,\ 3n,\ n+2)$**, a dla ostrosłupa **$(n+1,\ 2n,\ n+1)$**.
- W zadaniach praktycznych sprawdzaj liczbę ścian ($6$, $5$ lub $4$) i ujednolicaj jednostki przed mnożeniem.
- Jeśli wynik w mini-teście to $4$ lub $5$ poprawnych odpowiedzi – śmiało przechodź do sprawdzianu!
