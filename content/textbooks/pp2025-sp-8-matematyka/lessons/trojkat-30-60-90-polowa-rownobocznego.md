---
title: "Trójkąt 30°–60°–90° i wysokość trójkąta równobocznego"
requirements: ["kl7-8.VIII.7", "kl7-8.IX.2"]
minutes: 45
status: szkic
goals:
  - 'wyprowadzisz proporcje boków trójkąta 30°–60°–90° ($a, 2a, a\sqrt{3}$) jako połowy trójkąta równobocznego,'
  - 'wyznaczysz brakujące boki trójkąta 30°–60°–90° niezależnie od tego, który z trzech boków jest dany,'
  - 'zastosujesz bez kucia wzory na wysokość ($h = \frac{a\sqrt{3}}{2}$) i pole ($P = \frac{a^2\sqrt{3}}{4}$) trójkąta równobocznego.'
keywords: [trójkąt 30-60-90, trójkąt równoboczny, wysokość trójkąta równobocznego, pole trójkąta równobocznego, sześciokąt foremny]
---

## Druga ekierka w piórniku – skąd się wzięła?

W szkolnym zestawie przyborów leżą dwie ekierki. Pierwszą już znasz – to połowa kwadratu o kątach $45^\circ, 45^\circ, 90^\circ$. Druga jest smuklejsza i ma kąty **$30^\circ, 60^\circ, 90^\circ$**.

Skąd wziął się akurat taki kształt? Wyobraź sobie, że przyklejasz do siebie **dwie identyczne** smukłe ekierki wzdłuż ich dłuższych przyprostokątnych (jak dwa lustrzane odbicia). Sprawdź kąty powstałego dużego trójkąta:
- lewy dolny kąt: **$60^\circ$**,
- prawy dolny kąt: **$60^\circ$**,
- górny kąt: $30^\circ + 30^\circ =$ **$60^\circ$**!

Wszystkie trzy kąty mają po $60^\circ$ – powstał idealny **trójkąt równoboczny**! A to znaczy, że każdy **trójkąt $30^\circ$–$60^\circ$–$90^\circ$ jest dokładnie połową trójkąta równobocznego**. Ten jeden obraz pozwala zapomnieć o kuciu jakichkolwiek wzorów na pamięć!

## Skąd się biorą boki a, 2a i a√3?

```scene
model: matematyka/trojkaty-szczegolne
title: Trójkąt równoboczny przecięty wysokością
caption: 'Suwak ustawia najkrótszy bok $a$ – bok trójkąta równobocznego ma wtedy $2a$. Przetnij trójkąt wysokością.'
height: 470
params: { tryb: rownoboczny, zapis: podwojny, max: 9 }
controls:
  - { id: a, label: Najkrótszy bok a, type: slider, min: 2, max: 9, step: 1, value: 5, unit: cm }
  - { id: tnij, label: Przetnij, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Trójkąt równoboczny
    text: 'Każdy bok ma długość $2a = 10\ \text{cm}$, każdy kąt ma $60^\circ$.'
    state: { a: 5, tnij: 0, pokaz: 0 }
  - title: Cięcie wysokością
    text: 'Wysokość dzieli podstawę na pół – połówka ma $a = 5\ \text{cm}$ – a kąt przy wierzchołku na dwa kąty po $30^\circ$. Powstał trójkąt $30^\circ$–$60^\circ$–$90^\circ$. Jak długa jest wysokość?'
    state: { a: 5, tnij: 100, pokaz: 1 }
  - title: Wysokość liczy Pitagoras
    text: '$h^2 = 10^2 - 5^2 = 75$, więc $h = \sqrt{75} = \sqrt{25 \cdot 3} = 5\sqrt{3}$, czyli około $8{,}66\ \text{cm}$.'
    state: { a: 5, tnij: 100, pokaz: 2 }
  - title: Trzy boki, trzy kąty
    text: 'Naprzeciwko $30^\circ$ leży najkrótszy bok $a = 5$. Naprzeciwko $60^\circ$ – bok $a\sqrt{3} = 5\sqrt{3}$. Naprzeciwko $90^\circ$ – najdłuższy, $2a = 10$.'
    state: { a: 5, tnij: 100, pokaz: 3 }
  - title: Inny rozmiar, te same proporcje
    text: 'Dla $a = 7$ boki to $7$, $7\sqrt{3}$ i $14$. Kształt się nie zmienia – zmienia się tylko skala.'
    state: { a: 7, tnij: 100, pokaz: 3 }
  - title: Twoja kolej
    text: 'Zmieniaj $a$ suwakiem. Przeciwprostokątna jest zawsze dokładnie dwa razy dłuższa od boku leżącego naprzeciwko $30^\circ$.'
    state: { a: 3, tnij: 100, pokaz: 3 }
parts:
  - id: polowa
    name: Połowa trójkąta równobocznego
    text: 'Trójkąt prostokątny o kątach $30^\circ$, $60^\circ$, $90^\circ$.'
  - id: figura
    name: Druga połowa
    text: 'Lustrzane odbicie pierwszej – razem tworzą trójkąt równoboczny.'
  - id: ciecie
    name: Wysokość
    text: 'Linia cięcia trójkąta równobocznego – dłuższa przyprostokątna połówki.'
  - id: katy
    name: Kąty
    text: 'Kąt prosty i dwa kąty ostre, które razem dają $90^\circ$.'
  - id: boki
    name: Długości boków
    text: 'Dokładne, z pierwiastkiem, i przybliżone do dwóch miejsc po przecinku.'
  - id: rachunek
    name: Rachunek
    text: 'Twierdzenie Pitagorasa zapisane dla tej połówki.'
```

Weź trójkąt równoboczny, w którym każdy bok ma długość **$2a$**, i przetnij go wysokością $h$ dokładnie na pół. Otrzymujesz trójkąt o kątach $30^\circ, 60^\circ, 90^\circ$. Zobacz, jakie długości mają jego boki:

1. **Przeciwprostokątna** (naprzeciw kąta $90^\circ$) to cały bok trójkąta równobocznego: **$2a$**.
2. **Krótsza przyprostokątna** (naprzeciw kąta **$30^\circ$**) to dokładnie połowa podstawy: **$a$**.
3. **Dłuższa przyprostokątna** (naprzeciw kąta **$60^\circ$**) to wysokość $h$ – wyznaczamy ją krok po kroku z twierdzenia Pitagorasa:

```derivation
title: 'Wysokość połowy trójkąta równobocznego'
intro: 'W połowie trójkąta równobocznego przyprostokątne to $h$ oraz $a$, a przeciwprostokątna ma długość $2a$.'
task: 'h^2 + a^2 = (2a)^2'
idea: 'Twierdzenie Pitagorasa: w trójkącie prostokątnym suma kwadratów przyprostokątnych jest równa kwadratowi przeciwprostokątnej. Tu przyprostokątne to $h$ i $a$, a przeciwprostokątna to $2a$ – z tej równości wyznaczamy $h$ jak niewiadomą z równania.'
steps:
  - eq: 'h^2 + a^2 = (2a)^2'
    op: 'Podnosimy $2a$ do kwadratu'
    why: 'Kwadrat to liczba pomnożona przez samą siebie: $(2a)^2 = 2a \cdot 2a = 2 \cdot 2 \cdot a \cdot a = 4a^2$. Do kwadratu idzie i dwójka, i $a$.'
  - eq: 'h^2 + a^2 = 4a^2'
    op: 'Odejmujemy $a^2$ od obu stron'
    why: 'Jak na wadze szalkowej: zabieramy z obu stron to samo, więc równość zostaje. Po lewej zostaje samo $h^2$, a po prawej $4a^2 - a^2 = 3a^2$ – cztery jednakowe kwadraty bez jednego.'
  - eq: 'h^2 = 3a^2'
    op: 'Pierwiastkujemy obie strony'
    why: '$h$ to długość, czyli liczba dodatnia. Szukamy dodatniej liczby, która podniesiona do kwadratu daje $3a^2$ – to właśnie $\sqrt{3a^2}$.'
  - eq: 'h = \sqrt{3a^2}'
    op: 'Rozkładamy pierwiastek na dwa'
    why: 'Pierwiastek z iloczynu to iloczyn pierwiastków: $\sqrt{3 \cdot a^2} = \sqrt{3} \cdot \sqrt{a^2}$. A $\sqrt{a^2} = a$, bo $a$ jest dodatnie.'
  - eq: 'h = \sqrt{3} \cdot \sqrt{a^2} = a\sqrt{3}'
final: 'h = a\sqrt{3}'
result: 'Dłuższa przyprostokątna (naprzeciw kąta $60^\circ$) ma długość **$a\sqrt{3}$**.'
```

Sprawdź, czy kolejność długości zgadza się z wielkością kątów (naprzeciw większego kąta zawsze leży dłuższy bok!):
- naprzeciw $30^\circ$ $\longrightarrow$ **$a$** (najkrótszy bok),
- naprzeciw $60^\circ$ $\longrightarrow$ **$a\sqrt{3}$** (średni bok, bo $\sqrt{3} \approx 1{,}73$),
- naprzeciw $90^\circ$ $\longrightarrow$ **$2a$** (najdłuższy bok – dokładnie **dwa razy** dłuższy od boku naprzeciw $30^\circ$!).

```callout
kind: zapamietaj
title: Złota zasada trójkąta 30°–60°–90°
text: '**Naprzeciw kąta $30^\circ$ zawsze leży dokładnie POŁOWA przeciwprostokątnej!** Gdy znasz ten najkrótszy bok $a$, dwa pozostałe dostajesz w sekundę: przeciwprostokątna to **$2a$**, a bok naprzeciw $60^\circ$ to **$a\sqrt{3}$**.'
```

## Trzy sytuacje startowe – jak liczyć brakujące boki?

W zadaniach możesz dostać długość dowolnego z trzech boków. Niezależnie od tego, od którego zaczynasz, najlepsza strategia jest zawsze taka sama: **najpierw znajdź najkrótszy bok $a$ (ten naprzeciw $30^\circ$)**, a potem wpisz dwa pozostałe!

| Co jest dane w zadaniu? | Jak wyznaczyć najkrótszy bok $a$? | Przykład liczbowy |
| --- | --- | --- |
| Bok naprzeciw $30^\circ$ ($a$) | Masz go od razu! | $a = 5$ → boki: $5$, $5\sqrt{3}$, $10$ |
| Przeciwprostokątna ($2a$) | Podziel ją przez $2$ | $2a = 14$, więc $a = 7$ → boki: $7$, $7\sqrt{3}$, $14$ |
| Bok naprzeciw $60^\circ$ z $\sqrt{3}$ ($a\sqrt{3}$) | Po prostu skreśl $\sqrt{3}$ | $a\sqrt{3} = 8\sqrt{3}$, więc $a = 8$ → boki: $8$, $8\sqrt{3}$, $16$ |
| Bok naprzeciw $60^\circ$ bez $\sqrt{3}$ ($a\sqrt{3}$) | Podziel przez $\sqrt{3}$ (podziel przez $3$ i dopisz $\sqrt{3}$) | $a\sqrt{3} = 6$, więc $a = 2\sqrt{3}$ → boki: $2\sqrt{3}$, $6$, $4\sqrt{3}$ |

Sprawdźmy ostatni wiersz, który bywa najbardziej podchwytliwy!

```derivation
title: 'Przykład – bok naprzeciw 60° bez pierwiastka'
intro: 'Bok naprzeciw kąta $60^\circ$ ma długość $6$. Wyznaczamy najkrótszy bok $a$ oraz przeciwprostokątną $2a$.'
idea: 'Bok naprzeciw $60^\circ$ jest $\sqrt{3}$ razy dłuższy od najkrótszego boku: $a\sqrt{3} = 6$. Z tego równania najpierw wyznaczamy $a$, a przeciwprostokątną dostajemy potem z proporcji boków $a$, $a\sqrt{3}$, $2a$.'
parts:
  - label: 'a) najkrótszy bok'
    task: 'a\sqrt{3} = 6'
    steps:
      - eq: 'a\sqrt{3} = 6'
        op: 'Dzielimy obie strony przez $\sqrt{3}$'
        why: '$a\sqrt{3}$ to $a$ pomnożone przez $\sqrt{3}$. Mnożenie odwracamy dzieleniem – po obu stronach, żeby równość została.'
      - eq: 'a = \frac{6}{\sqrt{3}}'
        op: 'Mnożymy licznik i mianownik przez $\sqrt{3}$'
        why: 'To rozszerzanie ułamka (jak $\frac{1}{2} = \frac{2}{4}$) – jego wartość się nie zmienia. A $\sqrt{3} \cdot \sqrt{3} = 3$, więc w mianowniku zostaje zwykła liczba bez pierwiastka.'
      - eq: 'a = \frac{6\sqrt{3}}{3}'
        op: 'Skracamy przez $3$: $6 : 3 = 2$'
    final: 'a = 2\sqrt{3}'
  - label: 'b) przeciwprostokątna'
    task: '2a'
    steps:
      - eq: '2a = 2 \cdot 2\sqrt{3}'
        op: 'Mnożymy liczby przed pierwiastkiem'
        why: 'Przeciwprostokątna jest dwa razy dłuższa od boku naprzeciw $30^\circ$, więc podwajamy $a = 2\sqrt{3}$. Czynnik $\sqrt{3}$ przepisujemy bez zmian – podwajamy tylko liczbę $2$.'
        note: 'Sprawdzenie z twierdzenia Pitagorasa: $(2\sqrt{3})^2 + 6^2 = 12 + 36 = 48$ oraz $(4\sqrt{3})^2 = 48$. Wszystko się zgadza!'
    final: '2a = 4\sqrt{3}'
result: 'Boki tego trójkąta mają długości **$2\sqrt{3}$**, **$6$** oraz **$4\sqrt{3}$**.'
```

```callout
kind: uwaga
title: Nie pomyl boków przy 30° i 60°!
text: 'Połową przeciwprostokątnej jest bok leżący **naprzeciwko $30^\circ$** (czyli krótszy, sąsiadujący z kątem $60^\circ$), a nie bok leżący przy $30^\circ$! Zawsze patrz na rysunku, gdzie leży mniejszy kąt – naprzeciw niego siedzi najkrótszy bok $a$.'
```

## Wysokość i pole trójkąta równobocznego bez kucia

A teraz zmieńmy punkt widzenia na cały **trójkąt równoboczny**, którego bok oznaczamy tradycyjnie literą **$a$** (zamiast $2a$). Jak w dwie sekundy wyprowadzić wzór na jego wysokość i pole?

```scene
model: matematyka/trojkaty-szczegolne
title: Wysokość i pole trójkąta równobocznego o boku a
caption: 'Tym razem literą $a$ oznaczamy bok całego trójkąta równobocznego. Połowa podstawy to $a : 2$.'
height: 470
params: { tryb: rownoboczny, zapis: polowa, max: 14 }
controls:
  - id: a
    label: Bok trójkąta a
    type: choice
    options: [{ value: 4, label: 4 cm }, { value: 8, label: 8 cm }, { value: 14, label: 14 cm }]
  - { id: tnij, label: Przetnij, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Bok trójkąta to a
    text: 'Trójkąt równoboczny o boku $a = 8\ \text{cm}$.'
    state: { a: 8, tnij: 0, pokaz: 0 }
  - title: Połowa podstawy
    text: 'Wysokość odcina trójkąt $30^\circ$–$60^\circ$–$90^\circ$. Jego przeciwprostokątna to bok $a = 8$, a najkrótszy bok to połowa podstawy: $a : 2 = 4$.'
    state: { a: 8, tnij: 100, pokaz: 1 }
  - title: Wysokość
    text: 'Bok naprzeciwko $60^\circ$ jest $\sqrt{3}$ razy dłuższy od najkrótszego: $h = 4\sqrt{3} \approx 6{,}93\ \text{cm}$. Rachunek z twierdzenia Pitagorasa daje to samo: $\sqrt{48} = 4\sqrt{3}$.'
    state: { a: 8, tnij: 100, pokaz: 2 }
  - title: Pole
    text: '$P = \frac{1}{2} \cdot 8 \cdot 4\sqrt{3} = 16\sqrt{3}\ \text{cm}^2$ – tak samo jak ze wzoru $\frac{a^2\sqrt{3}}{4} = \frac{64\sqrt{3}}{4}$.'
    state: { a: 8, tnij: 100, pokaz: 3 }
  - title: Twoja kolej
    text: 'Wybierz inny bok i sprawdź, czy wysokość to zawsze połowa boku pomnożona przez $\sqrt{3}$.'
    state: { a: 4, tnij: 100, pokaz: 3 }
parts:
  - id: polowa
    name: Połowa trójkąta równobocznego
    text: 'Trójkąt prostokątny o kątach $30^\circ$, $60^\circ$, $90^\circ$.'
  - id: figura
    name: Druga połowa
    text: 'Lustrzane odbicie pierwszej – razem tworzą trójkąt równoboczny.'
  - id: ciecie
    name: Wysokość
    text: 'Linia cięcia trójkąta równobocznego – dłuższa przyprostokątna połówki.'
  - id: katy
    name: Kąty
    text: 'Kąt prosty i dwa kąty ostre, które razem dają $90^\circ$.'
  - id: boki
    name: Długości boków
    text: 'Dokładne, z pierwiastkiem, i przybliżone do dwóch miejsc po przecinku.'
  - id: rachunek
    name: Rachunek
    text: 'Twierdzenie Pitagorasa zapisane dla tej połówki.'
```

```steps
title: Wyprowadzenie wysokości i pola trójkąta równobocznego o boku a
steps:
  - icon: '🔺'
    title: 'Krok 1: przetnij trójkąt wysokością na pół'
    text: 'Wysokość $h$ dzieli trójkąt równoboczny o boku $a$ na dwa przystające trójkąty $30^\circ$–$60^\circ$–$90^\circ$. Przeciwprostokątna to bok $a$.'
  - icon: '✂️'
    title: 'Krok 2: połowa podstawy naprzeciw 30°'
    text: 'Najkrótszy bok (połowa podstawy) leży naprzeciw kąta $30^\circ$, więc ma długość **$\frac{a}{2}$**.'
  - icon: '📏'
    title: 'Krok 3: wysokość naprzeciw 60°'
    text: 'Bok naprzeciw $60^\circ$ jest $\sqrt{3}$ razy dłuższy od najkrótszego boku, więc wysokość wynosi: **$h = \frac{a}{2} \cdot \sqrt{3} = \frac{a\sqrt{3}}{2}$**.'
  - icon: '🟩'
    title: 'Krok 4: pole trójkąta równobocznego'
    text: 'Podstawiamy do zwykłego wzoru $P = \frac{1}{2} \cdot a \cdot h$: otrzymujemy **$P = \frac{1}{2} \cdot a \cdot \frac{a\sqrt{3}}{2} = \frac{a^2\sqrt{3}}{4}$**!'
done: Wzory wynikają same z połowy trójkąta!
```

```callout
kind: definicja
title: Wysokość i pole trójkąta równobocznego o boku a
text: 'Dla każdego trójkąta równobocznego o boku długości $a$: wysokość wynosi **$h = \frac{a\sqrt{3}}{2}$**, a pole wynosi **$P = \frac{a^2\sqrt{3}}{4}$**.'
```

### Przykład 1 – wprost ze wzoru

```derivation
title: 'Przykład 1 – wysokość i pole trójkąta równobocznego'
intro: 'Obliczamy wysokość $h$ i pole $P$ trójkąta równobocznego o boku $a = 8\ \text{cm}$.'
idea: 'Korzystamy z wzorów wyprowadzonych z połowy trójkąta równobocznego: $h = \frac{a\sqrt{3}}{2}$ (wysokość leży naprzeciw kąta $60^\circ$, a najkrótszy bok połówki to $\frac{a}{2}$) oraz $P = \frac{a^2\sqrt{3}}{4}$. Za $a$ wstawiamy $8$.'
parts:
  - label: 'a) wysokość'
    task: 'h = \frac{a\sqrt{3}}{2}'
    steps:
      - eq: 'h = \frac{8\sqrt{3}}{2}'
        op: 'Dzielimy $8$ przez $2$'
        why: '$\frac{8\sqrt{3}}{2}$ to iloczyn $8 \cdot \sqrt{3}$ podzielony na dwie równe części. Wystarczy wziąć połowę z liczby $8$ – czynnik $\sqrt{3}$ zostaje bez zmian.'
    final: 'h = 4\sqrt{3}\ \text{cm}'
  - label: 'b) pole'
    task: 'P = \frac{a^2\sqrt{3}}{4}'
    steps:
      - eq: 'P = \frac{8^2\sqrt{3}}{4}'
        op: 'Najpierw potęga: $8^2 = 8 \cdot 8 = 64$'
        why: 'Do kwadratu podnosimy tylko bok $a$, nie $\sqrt{3}$. Potęgowanie wykonujemy przed mnożeniem i dzieleniem.'
      - eq: 'P = \frac{64\sqrt{3}}{4}'
        op: 'Dzielimy $64$ przez $4$'
    final: 'P = 16\sqrt{3}\ \text{cm}^2'
result: 'Wysokość wynosi **$4\sqrt{3}\ \text{cm}$**, a pole **$16\sqrt{3}\ \text{cm}^2$**.'
```

### Przykład 2 – zadanie odwrotne (znasz wysokość)

```derivation
title: 'Przykład 2 – od wysokości do obwodu i pola'
intro: 'Wysokość trójkąta równobocznego wynosi $h = 5\sqrt{3}\ \text{cm}$. Najpierw wyznaczamy jego bok $a$, a potem obwód i pole.'
idea: 'Wzór $h = \frac{a\sqrt{3}}{2}$ działa w obie strony: gdy znamy wysokość, wpisujemy ją do wzoru i rozwiązujemy równanie z niewiadomą $a$. Ze znanym bokiem obwód i pole liczymy już wprost.'
parts:
  - label: 'a) bok'
    task: '\frac{a\sqrt{3}}{2} = 5\sqrt{3}'
    steps:
      - eq: '\frac{a\sqrt{3}}{2} = 5\sqrt{3}'
        op: 'Dzielimy obie strony przez $\sqrt{3}$'
        why: 'Po obu stronach stoi czynnik $\sqrt{3}$. Dzielimy obie strony przez tę samą liczbę – równość zostaje, jak na wadze – i $\sqrt{3}$ znika.'
      - eq: '\frac{a}{2} = 5'
        op: 'Mnożymy obie strony przez $2$'
        why: 'Połowa boku ma długość $5$, więc cały bok jest dwa razy dłuższy.'
    final: 'a = 10\ \text{cm}'
  - label: 'b) obwód'
    task: 'Ob = 3a'
    idea: 'Wszystkie trzy boki trójkąta równobocznego są równe, więc obwód to trzy razy bok.'
    final: 'Ob = 3 \cdot 10 = 30\ \text{cm}'
  - label: 'c) pole'
    task: 'P = \frac{a^2\sqrt{3}}{4}'
    steps:
      - eq: 'P = \frac{10^2\sqrt{3}}{4}'
        op: 'Najpierw potęga: $10^2 = 100$'
        why: 'Do kwadratu podnosimy tylko bok $a = 10$, nie $\sqrt{3}$. Potęgowanie wykonujemy przed dzieleniem.'
      - eq: 'P = \frac{100\sqrt{3}}{4}'
        op: 'Dzielimy $100$ przez $4$'
    final: 'P = 25\sqrt{3}\ \text{cm}^2'
result: 'Bok trójkąta ma długość **$10\ \text{cm}$**, obwód wynosi **$30\ \text{cm}$**, a pole **$25\sqrt{3}\ \text{cm}^2$**.'
```

```callout
kind: ciekawostka
title: Sześciokąt foremny – sześć trójkątów w jednym!
text: 'Jeśli połączysz środek sześciokąta foremnego (kształtu komórki plastra miodu albo nakrętki na śrubę) ze wszystkimi sześcioma wierzchołkami, otrzymasz dokładnie **6 przystających trójkątów równobocznych** o boku $a$! Dlatego pole sześciokąta foremnego to po prostu $6 \cdot \frac{a^2\sqrt{3}}{4} = \frac{3a^2\sqrt{3}}{2}$. Przyda się to w rozdziale o graniastosłupach!'
```

## Poćwicz w praktyce

```match
title: Dopasuj opis trójkąta do szukanej wielkości
pairs:
  - { left: 'trójkąt 30°–60°–90°, przeciwprostokątna 18 cm', right: 'najkrótszy bok 9 cm, dłuższa przyprostokątna 9√3 cm' }
  - { left: 'trójkąt 30°–60°–90°, najkrótszy bok 6 cm', right: 'przeciwprostokątna 12 cm, bok naprzeciw 60° to 6√3 cm' }
  - { left: 'trójkąt równoboczny o boku 12 cm', right: 'wysokość 6√3 cm, pole 36√3 cm²' }
  - { left: 'trójkąt równoboczny o wysokości 4√3 cm', right: 'bok 8 cm, obwód 24 cm' }
  - { left: 'trójkąt 30°–60°–90°, bok naprzeciw 60° to 3 cm', right: 'najkrótszy bok √3 cm, przeciwprostokątna 2√3 cm' }
```

```reveal
title: Zadanie 1 – romb o kącie ostrym 60°
prompt: 'Romb ma bok długości $10\ \text{cm}$, a jego kąt ostry wynosi $60^\circ$. Oblicz wysokość oraz pole tego rombu.'
hint: 'Opuść wysokość z górnego wierzchołka na dolną podstawę. Powstanie trójkąt 30°–60°–90°, w którym bok rombu ($10\ \text{cm}$) jest przeciwprostokątną!'
idea: 'Wysokość opuszczona z wierzchołka rombu odcina trójkąt prostokątny z kątem $60^\circ$ – czyli trójkąt $30^\circ$–$60^\circ$–$90^\circ$, połowę trójkąta równobocznego. Bok rombu jest w nim przeciwprostokątną, więc pozostałe boki znamy z proporcji $a$, $a\sqrt{3}$, $2a$.'
parts:
  - label: 'a) wysokość rombu'
    steps:
      - text: 'Bok rombu ($10\ \text{cm}$) jest przeciwprostokątną. Krótsza przyprostokątna – naprzeciw kąta $30^\circ$ – to jej połowa:'
        eq: '10 : 2 = 5\ \text{cm}'
        op: 'Mnożymy przez $\sqrt{3}$'
        why: 'Wysokość leży naprzeciw kąta $60^\circ$ rombu, czyli jest dłuższą przyprostokątną – a ta jest $\sqrt{3}$ razy dłuższa od krótszej.'
    final: 'h = 5\sqrt{3}\ \text{cm}'
  - label: 'b) pole rombu'
    task: 'P = a \cdot h'
    idea: 'Romb jest równoległobokiem, więc jego pole to iloczyn boku i wysokości opuszczonej na ten bok.'
    steps:
      - eq: 'P = 10 \cdot 5\sqrt{3}'
        op: 'Mnożymy $10 \cdot 5 = 50$'
        why: '$5\sqrt{3}$ to $5 \cdot \sqrt{3}$. Kolejność mnożenia nie ma znaczenia, więc mnożymy najpierw zwykłe liczby, a $\sqrt{3}$ przepisujemy.'
    final: 'P = 50\sqrt{3}\ \text{cm}^2'
result: 'Wysokość rombu wynosi **$5\sqrt{3}\ \text{cm}$**, a jego pole **$50\sqrt{3}\ \text{cm}^2$**. Inny sposób: krótsza przekątna dzieli ten romb na dwa trójkąty równoboczne o boku $10\ \text{cm}$ (każdy o polu $25\sqrt{3}\ \text{cm}^2$), czyli razem $50\sqrt{3}\ \text{cm}^2$!'
```

```reveal
title: Zadanie 2 – gdy wysokość równobocznego nie ma pierwiastka
prompt: 'Trójkąt równoboczny ma wysokość równą $9\ \text{cm}$. Oblicz długość boku oraz pole tego trójkąta.'
hint: 'Podstaw $h = 9$ do wzoru $\frac{a\sqrt{3}}{2} = 9$, pomnóż obie strony przez $2$, a potem podziel przez $\sqrt{3}$ i usuń niewymierność z mianownika.'
idea: 'Wzór $h = \frac{a\sqrt{3}}{2}$ czytamy jak równanie: znamy $h = 9$, szukamy $a$. Rozwiązujemy je działaniami odwrotnymi, wykonanymi po obu stronach. Pole liczymy potem ze zwykłego wzoru $P = \frac{1}{2} \cdot a \cdot h$, bo znamy już i bok, i wysokość.'
parts:
  - label: 'a) bok'
    task: '\frac{a\sqrt{3}}{2} = 9'
    steps:
      - eq: '\frac{a\sqrt{3}}{2} = 9'
        op: 'Mnożymy obie strony przez $2$'
        why: 'Lewa strona to połowa liczby $a\sqrt{3}$. Skoro połowa wynosi $9$, całość jest dwa razy większa – mnożymy obie strony, żeby równość została.'
      - eq: 'a\sqrt{3} = 18'
        op: 'Dzielimy obie strony przez $\sqrt{3}$'
        why: '$a\sqrt{3}$ to $a$ razy $\sqrt{3}$ – mnożenie odwracamy dzieleniem.'
      - eq: 'a = \frac{18}{\sqrt{3}}'
        op: 'Mnożymy licznik i mianownik przez $\sqrt{3}$'
        why: 'To rozszerzanie ułamka – jego wartość się nie zmienia. A $\sqrt{3} \cdot \sqrt{3} = 3$, więc w mianowniku nie ma już pierwiastka (usuwamy niewymierność).'
      - eq: 'a = \frac{18\sqrt{3}}{3}'
        op: 'Skracamy przez $3$: $18 : 3 = 6$'
      - eq: 'a = 6\sqrt{3}\ \text{cm}'
      - label: 'Sprawdzenie'
        eq: 'h = \frac{6\sqrt{3} \cdot \sqrt{3}}{2} = \frac{18}{2} = 9\ \text{cm}'
        note: 'Wysokość dla boku $6\sqrt{3}$ wynosi $9\ \text{cm}$ – zgadza się z treścią zadania.'
    final: 'a = 6\sqrt{3}\ \text{cm}'
  - label: 'b) pole'
    task: 'P = \frac{1}{2} \cdot a \cdot h'
    steps:
      - eq: 'P = \frac{1}{2} \cdot 6\sqrt{3} \cdot 9'
        op: 'Połowa z $6\sqrt{3}$ to $3\sqrt{3}$'
        why: 'Mnożenie przez $\frac{1}{2}$ to branie połowy. Połowę bierzemy z liczby $6$, a czynnik $\sqrt{3}$ zostaje.'
      - eq: 'P = 3\sqrt{3} \cdot 9'
        op: 'Mnożymy liczby: $3 \cdot 9 = 27$'
    final: 'P = 27\sqrt{3}\ \text{cm}^2'
result: 'Bok trójkąta ma długość **$6\sqrt{3}\ \text{cm}$**, a jego pole wynosi **$27\sqrt{3}\ \text{cm}^2$**.'
```

```reveal
title: Zadanie 3 – zjeżdżalnia pod kątem 30°
prompt: 'Prosta zjeżdżalnia na placu zabaw ma długość ślizgu $6\ \text{m}$ i jest nachylona do poziomego podłoża pod kątem $30^\circ$. Na jakiej wysokości nad ziemią znajduje się jej szczyt oraz jak długi cień rzuca na ziemię (w pionie z góry)?'
hint: 'Ślizg zjeżdżalni to przeciwprostokątna ($6\ \text{m}$), a wysokość podestu leży dokładnie naprzeciw kąta $30^\circ$!'
idea: 'Ślizg, ziemia i pion pod szczytem tworzą trójkąt prostokątny z kątem $30^\circ$ – połowę trójkąta równobocznego. Ślizg jest w nim przeciwprostokątną $2a = 6\ \text{m}$, a pozostałe boki wynikają z proporcji $a$, $a\sqrt{3}$, $2a$.'
parts:
  - label: 'a) wysokość szczytu'
    steps:
      - eq: '2a = 6\ \text{m}'
        op: 'Bierzemy połowę przeciwprostokątnej'
        why: 'Wysokość leży naprzeciw kąta $30^\circ$. Dwie takie połówki złożone razem dają trójkąt równoboczny: ślizg jest jego bokiem, a wysokość – połową innego boku. Boki równobocznego są równe, więc wysokość to połowa ślizgu.'
    final: 'h = a = 6 : 2 = 3\ \text{m}'
  - label: 'b) długość cienia'
    idea: 'Poziomy odcinek pod zjeżdżalnią leży naprzeciw kąta $60^\circ$, więc jest $\sqrt{3}$ razy dłuższy od wysokości (to bok $a\sqrt{3}$ z twierdzenia Pitagorasa).'
    steps:
      - eq: 'd = a\sqrt{3} = 3\sqrt{3}\ \text{m}'
        op: 'Szacujemy: $\sqrt{3} \approx 1{,}73$'
        why: 'Żeby wiedzieć, ile to metrów, zastępujemy pierwiastek przybliżeniem: $3 \cdot 1{,}73 = 5{,}19 \approx 5{,}2$.'
    final: 'd = 3\sqrt{3}\ \text{m} \approx 5{,}2\ \text{m}'
result: 'Szczyt zjeżdżalni znajduje się na wysokości **$3\ \text{m}$**, a cień rzucany pionowo z góry ma długość **$3\sqrt{3}\ \text{m} \approx 5{,}2\ \text{m}$**.'
```

## Sprawdź się

```quiz
title: Trójkąt 30°–60°–90° i trójkąt równoboczny
questions:
  - question: 'Przeciwprostokątna trójkąta o kątach $30^\circ, 60^\circ, 90^\circ$ ma długość $12\ \text{cm}$. Jaką długość ma bok leżący naprzeciwko kąta $30^\circ$?'
    options:
      - text: '$6\ \text{cm}$'
        correct: true
      - text: '$6\sqrt{3}\ \text{cm}$'
        feedback: '$6\sqrt{3}\ \text{cm}$ ma bok naprzeciw $60^\circ$, a naprzeciw $30^\circ$ leży po prostu połowa przeciwprostokątnej!'
      - text: '$4\ \text{cm}$'
        feedback: 'Dzielimy przez $2$, a nie przez $3$ – trójkąt $30^\circ$–$60^\circ$–$90^\circ$ to połowa równobocznego.'
      - text: '$6\sqrt{2}\ \text{cm}$'
        feedback: '$\sqrt{2}$ należy do trójkąta $45^\circ$–$45^\circ$–$90^\circ$.'
    explanation: 'Naprzeciw kąta $30^\circ$ zawsze leży połowa przeciwprostokątnej: $12 : 2 = 6\ \text{cm}$.'
  - question: 'W trójkącie $30^\circ$–$60^\circ$–$90^\circ$ krótsza przyprostokątna ma długość $4\ \text{cm}$. Jaką długość ma dłuższa przyprostokątna?'
    options:
      - text: '$4\sqrt{3}\ \text{cm}$'
        correct: true
      - text: '$8\ \text{cm}$'
        feedback: '$8\ \text{cm}$ to długość przeciwprostokątnej, a pytanie dotyczy dłuższej przyprostokątnej.'
      - text: '$4\sqrt{2}\ \text{cm}$'
        feedback: 'Dłuższa przyprostokątna naprzeciw $60^\circ$ to $a\sqrt{3}$, a nie $a\sqrt{2}$.'
      - text: '$2\sqrt{3}\ \text{cm}$'
        feedback: 'Dłuższa przyprostokątna jest większa od krótszej ($4\ \text{cm}$), a $2\sqrt{3} \approx 3{,}46\ \text{cm}$.'
    explanation: 'Skoro najkrótszy bok to $a = 4\ \text{cm}$, bok naprzeciw $60^\circ$ wynosi $a\sqrt{3} = 4\sqrt{3}\ \text{cm}$.'
  - question: 'Jaką wysokość ma trójkąt równoboczny o boku $10\ \text{cm}$?'
    options:
      - text: '$5\sqrt{3}\ \text{cm}$'
        correct: true
      - text: '$10\sqrt{3}\ \text{cm}$'
        feedback: 'Wysokość jest krótsza od boku! Ze wzoru $h = \frac{a\sqrt{3}}{2}$ trzeba podzielić przez $2$.'
      - text: '$25\sqrt{3}\ \text{cm}$'
        feedback: '$25\sqrt{3}\ \text{cm}^2$ to pole tego trójkąta, a nie jego wysokość.'
      - text: '$5\sqrt{2}\ \text{cm}$'
        feedback: 'W trójkącie równobocznym występuje $\sqrt{3}$, nie $\sqrt{2}$.'
    explanation: |
      Podstawiamy bok $a = 10\ \text{cm}$ do wzoru $h = \frac{a\sqrt{3}}{2}$:

      $$
      h = \frac{10\sqrt{3}}{2}
      $$

      Skracamy ułamek przez $2$:

      $$
      h = 5\sqrt{3}\ \text{cm}
      $$
  - question: 'Ile wynosi pole trójkąta równobocznego o boku $6\ \text{cm}$?'
    options:
      - text: '$9\sqrt{3}\ \text{cm}^2$'
        correct: true
      - text: '$18\sqrt{3}\ \text{cm}^2$'
        feedback: 'Pamiętaj o dzieleniu przez $4$ we wzorze $P = \frac{a^2\sqrt{3}}{4}$ (tutaj $\frac{36\sqrt{3}}{4} = 9\sqrt{3}$).'
      - text: '$3\sqrt{3}\ \text{cm}^2$'
        feedback: '$3\sqrt{3}\ \text{cm}$ to wysokość tego trójkąta, a nie pole!'
      - text: '$36\sqrt{3}\ \text{cm}^2$'
        feedback: 'Zapomniano podzielić przez $4$: $6^2 = 36$, ale $P = \frac{36\sqrt{3}}{4} = 9\sqrt{3}\ \text{cm}^2$.'
    explanation: |
      Podstawiamy $a = 6\ \text{cm}$ do wzoru $P = \frac{a^2\sqrt{3}}{4}$:

      $$
      P = \frac{6^2\sqrt{3}}{4}
      $$

      $$
      P = \frac{36\sqrt{3}}{4} = 9\sqrt{3}\ \text{cm}^2
      $$
  - question: 'W trójkącie $30^\circ$–$60^\circ$–$90^\circ$ bok leżący naprzeciwko kąta $60^\circ$ ma długość $12\ \text{cm}$. Jaką długość ma najkrótszy bok tego trójkąta?'
    options:
      - text: '$4\sqrt{3}\ \text{cm}$'
        correct: true
      - text: '$6\ \text{cm}$'
        feedback: 'Połową jest bok naprzeciw $30^\circ$ względem przeciwprostokątnej, a tutaj $12\ \text{cm}$ leży naprzeciw $60^\circ$!'
      - text: '$12\sqrt{3}\ \text{cm}$'
        feedback: 'Najkrótszy bok musi być krótszy od boku $12\ \text{cm}$ – dzielimy przez $\sqrt{3}$, nie mnożymy.'
      - text: '$6\sqrt{3}\ \text{cm}$'
        feedback: 'Sprawdź: $(6\sqrt{3}) \cdot \sqrt{3} = 18 \neq 12$.'
    explanation: |
      Bok naprzeciw $60^\circ$ ma postać $a\sqrt{3}$, więc zapisujemy równanie:

      $$
      a\sqrt{3} = 12
      $$

      Dzielimy przez $\sqrt{3}$ i usuwamy niewymierność z mianownika:

      $$
      a = \frac{12}{\sqrt{3}} = \frac{12\sqrt{3}}{3}
      $$

      $$
      a = 4\sqrt{3}\ \text{cm}
      $$
```

## Podsumowanie

- **Trójkąt $30^\circ$–$60^\circ$–$90^\circ$** jest dokładnie **połową trójkąta równobocznego**.
- Długości jego boków pozostają zawsze w proporcji: **$a$** (naprzeciw $30^\circ$), **$a\sqrt{3}$** (naprzeciw $60^\circ$) i **$2a$** (przeciwprostokątna naprzeciw $90^\circ$).
- Aby od boku naprzeciw $60^\circ$ (bez pierwiastka) przejść do najkrótszego boku $a$, **podziel przez $3$ i dopisz $\sqrt{3}$** (czyli usuń niewymierność z $\frac{b}{\sqrt{3}}$).
- Z tej jednej zależności bez kucia wynikają wzory dla **trójkąta równobocznego o boku $a$**: wysokość **$h = \frac{a\sqrt{3}}{2}$** oraz pole **$P = \frac{a^2\sqrt{3}}{4}$**.
- **Sześciokąt foremny** o boku $a$ to po prostu sześć takich trójkątów równobocznych złożonych wokół wspólnego środka.
