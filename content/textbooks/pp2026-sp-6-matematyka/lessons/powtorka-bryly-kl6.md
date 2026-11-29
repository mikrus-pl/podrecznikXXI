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

### 2. Długość krawędzi, pole powierzchni i objętość

| Wielkość | Co mierzy w życiu? | Sześcian (krawędź $a$) | Prostopadłościan ($a, b, c$) | Jednostki i skok |
|---|---|---|---|---|
| Suma krawędzi | drut na szkielet bryły | $12a$ | $4a + 4b + 4c$ | $\text{cm}, \text{dm}, \text{m}$ (co $10$) |
| Pole powierzchni $P_c$ | papier do owinięcia, farba, szkło | $6a^2$ | $2ab + 2ac + 2bc$ | $\text{cm}^2, \text{dm}^2, \text{m}^2$ (co $100$) |
| Objętość $V$ | pojemność w środku, woda, beton | $a^3$ | $a \cdot b \cdot c$ | $\text{cm}^3\ (\text{ml}), \text{dm}^3\ (\text{l}), \text{m}^3$ (co $1000$) |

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
answer: |-
  1. Graniastosłup: $3n = 18 \implies n = 6$, więc podstawą graniastosłupa jest **sześciokąt**.
  2. Liczba ścian tego graniastosłupa: $S = 6 + 2 = 8$.
  3. Ostrosłup ma $8$ wierzchołków, czyli $m + 1 = 8 \implies m = 7$. Podstawą ostrosłupa jest **siedmiokąt**.
```

```reveal
title: Trening 2 – od obwodu siatki sześcianu do jego pola i objętości
prompt: 'Wycięta z kartonu siatka pewnego sześcianu ma obwód zewnętrzny równy $56\ \text{cm}$. Po sklejeniu powstała zamknięta kostka. Oblicz długość krawędzi, pole powierzchni całkowitej i objętość tej kostki.'
hint: 'Przypomnij sobie z laboratorium: każda poprawna siatka sześcianu ma dokładnie $14$ krawędzi zewnętrznych!'
answer: |-
  - Długość jednej krawędzi: $a = 56 : 14 = 4\ \text{cm}$.
  - Pole powierzchni całkowitej: $P_c = 6 \cdot 4^2 = 6 \cdot 16 = 96\ \text{cm}^2$.
  - Objętość: $V = 4^3 = 4 \cdot 4 \cdot 4 = 64\ \text{cm}^3$.
```

```reveal
title: Trening 3 – otwarta skrzynia na zabawki
prompt: 'Stolarz zbudował ze sklejki otwartą skrzynię (bez pokrywy) o długości $80\ \text{cm}$, szerokości $50\ \text{cm}$ i wysokości $40\ \text{cm}$. Ile decymetrów kwadratowych sklejki zużyto na dno i cztery ściany boczne skrzyni?'
hint: 'Zamień wymiary na decymetry ($8\ \text{dm}$, $5\ \text{dm}$, $4\ \text{dm}$) i pamiętaj, że skrzynia nie ma górnej pokrywy!'
answer: |-
  Wymiary w decymetrach: $a = 8\ \text{dm}$, $b = 5\ \text{dm}$, $c = 4\ \text{dm}$.
  - Dno: $8 \cdot 5 = 40\ \text{dm}^2$.
  - Ściany boczne: $2 \cdot (8 \cdot 4) + 2 \cdot (5 \cdot 4) = 64 + 40 = 104\ \text{dm}^2$.
  - Razem: $40 + 104 = 144\ \text{dm}^2$.

  Zużyto $144\ \text{dm}^2$ sklejki.
```

```reveal
title: Trening 4 – dwuczęściowy zbiornik na deszczówkę
prompt: 'Zbiornik na deszczówkę składa się z dolnego prostopadłościanu o wymiarach $1\ \text{m} \times 1\ \text{m} \times 0{,}8\ \text{m}$ oraz stojącej na nim mniejszej nadstawki o wymiarach $0{,}5\ \text{m} \times 0{,}5\ \text{m} \times 0{,}4\ \text{m}$. Ile litrów wody mieści cały zbiornik?'
hint: 'Oblicz osobno objętość dolnej i górnej części w metrach sześciennych, dodaj je, a wynik pomnóż przez $1000$.'
answer: |-
  - Dolna część: $V_1 = 1 \cdot 1 \cdot 0{,}8 = 0{,}8\ \text{m}^3$.
  - Nadstawka: $V_2 = 0{,}5 \cdot 0{,}5 \cdot 0{,}4 = 0{,}25 \cdot 0{,}4 = 0{,}1\ \text{m}^3$.
  - Łącznie: $V = 0{,}8 + 0{,}1 = 0{,}9\ \text{m}^3$.
  - W litrach: $0{,}9 \cdot 1000 = 900\ \text{l}$.

  Zbiornik mieści $900$ litrów wody.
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
    explanation: 'Sześcian ma $12$ równych krawędzi, więc $a = 72 : 12 = 6\ \text{cm}$. Stąd $V = 6^3 = 216\ \text{cm}^3$.'
  - question: 'Pewien ostrosłup ma dokładnie $14$ krawędzi. Ile ma wszystkich ścian (łącznie z podstawą)?'
    options:
      - text: '$8$'
        correct: true
      - text: '$7$'
        feedback: '$7$ to liczba boków podstawy (i ścian bocznych). Dodaj jeszcze samą podstawę!'
      - text: '$9$'
        feedback: 'Ostrosłup ma tylko jedną podstawę, więc $S = n + 1 = 8$ (nie $n + 2$).'
      - text: '$15$'
    explanation: 'Skoro $2n = 14$, to $n = 7$ (siedmiokąt w podstawie). Liczba ścian wynosi $n + 1 = 8$.'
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
    explanation: 'Pamiętaj o równości $1\ \text{dm}^3 = 1\ \text{l} = 1000\ \text{cm}^3$, stąd $4\ \text{dm}^3 = 4\ \text{l} = 4000\ \text{cm}^3$.'
  - question: 'Jak zmieni się objętość sześcianu, jeśli każdą jego krawędź zwiększymy $2$ razy?'
    options:
      - text: 'Wzrośnie $8$ razy'
        correct: true
      - text: 'Wzrośnie $2$ razy'
        feedback: 'Wszystkie trzy wymiary (długość, szerokość i wysokość) rosną $2$ razy: $2 \cdot 2 \cdot 2 = 8$!'
      - text: 'Wzrośnie $4$ razy'
        feedback: '$4$ razy rośnie pole powierzchni ($2 \cdot 2$), a objętość rośnie $2 \cdot 2 \cdot 2 = 8$ razy!'
      - text: 'Wzrośnie $6$ razy'
    explanation: 'Jeśli krawędź zmieni się z $a$ na $2a$, to nowa objętość wynosi $(2a) \cdot (2a) \cdot (2a) = 8a^3$, czyli $8$ razy więcej.'
  - question: 'Prostopadłościan ma objętość $90\ \text{cm}^3$, długość $6\ \text{cm}$ i szerokość $5\ \text{cm}$. Ile wynosi jego wysokość?'
    options:
      - text: '$3\ \text{cm}$'
        correct: true
      - text: '$15\ \text{cm}$'
        feedback: 'Najpierw pomnóż $6 \cdot 5 = 30\ \text{cm}^2$ (pole podstawy), a potem podziel $90 : 30$.'
      - text: '$6\ \text{cm}$'
      - text: '$18\ \text{cm}$'
    explanation: 'Z równania $6 \cdot 5 \cdot c = 90$ otrzymujemy $30 \cdot c = 90$, czyli $c = 3\ \text{cm}$.'
```

## Podsumowanie

- Zawsze zaczynaj zadanie od sprawdzenia, **co** dokładnie liczysz: długość krawędzi (cm), powierzchnię ścian (cm²) czy pojemność wnętrza (cm³ / litry).
- Dla graniastosłupa $n$-kątnego zapamiętaj trójkę **$(2n,\ 3n,\ n+2)$**, a dla ostrosłupa **$(n+1,\ 2n,\ n+1)$**.
- W zadaniach praktycznych sprawdzaj liczbę ścian ($6$, $5$ lub $4$) i ujednolicaj jednostki przed mnożeniem.
- Jeśli wynik w mini-teście to $4$ lub $5$ poprawnych odpowiedzi – śmiało przechodź do sprawdzianu!
