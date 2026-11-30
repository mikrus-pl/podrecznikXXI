---
title: "Trójkąt 30°–60°–90° i wysokość trójkąta równobocznego"
requirements: ["kl7-8.3.5"]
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
title: 'Wyprowadzenie długości boku naprzeciw 60° (wysokości h)'
intro: 'W połowie trójkąta równobocznego przyprostokątne to $h$ oraz $a$, a przeciwprostokątna ma długość $2a$.'
steps:
  - label: 'Krok 1 – Zapis twierdzenia Pitagorasa'
    eq: 'h^2 + a^2 = (2a)^2'
    op: 'Podnosimy nawias $(2a)$ do kwadratu'
    why: 'Kwadrat iloczynu to iloczyn kwadratów: $(2a)^2 = 2^2 \cdot a^2 = 4a^2$.'
  - eq: 'h^2 + a^2 = 4a^2'
    op: 'Odejmujemy $a^2$ od obu stron równania'
    why: 'Chcemy, aby po lewej stronie zostało samo $h^2$.'
  - eq: 'h^2 = 3a^2'
    op: 'Wyciągamy pierwiastek kwadratowy z obu stron'
    why: 'Długości boków są dodatnie ($a > 0$, $h > 0$), więc $\sqrt{3a^2} = a\sqrt{3}$.'
  - eq: 'h = a\sqrt{3}'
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
title: 'Przykład – bok naprzeciw 60° bez pierwiastka (a√3 = 6)'
intro: 'Wyznaczamy najkrótszy bok $a$ oraz przeciwprostokątną $2a$, gdy bok naprzeciw kąta $60^\circ$ ma długość $6$.'
steps:
  - label: 'Krok 1 – Równanie na najkrótszy bok a'
    eq: 'a\sqrt{3} = 6'
    op: 'Dzielimy obie strony przez $\sqrt{3}$'
    why: 'Chcemy wyznaczyć sam bok $a$ leżący naprzeciw kąta $30^\circ$.'
  - eq: 'a = \frac{6}{\sqrt{3}}'
    op: 'Usuwamy niewymierność z mianownika (mnożymy licznik i mianownik przez $\sqrt{3}$)'
    why: 'W mianowniku dostajemy zwykłą liczbę całkowitą: $\sqrt{3} \cdot \sqrt{3} = 3$.'
  - eq: 'a = \frac{6\sqrt{3}}{3}'
    op: 'Skracamy ułamek przez $3$'
    why: '$6 : 3 = 2$, więc otrzymujemy prostą postać długości najkrótszego boku.'
  - eq: 'a = 2\sqrt{3}'
    op: 'Obliczamy przeciwprostokątną $2a$'
    why: 'Przeciwprostokątna jest dwa razy dłuższa od boku naprzeciw $30^\circ$.'
  - label: 'Krok 2 – Przeciwprostokątna'
    eq: '2a = 4\sqrt{3}'
    note: 'Sprawdzenie z twierdzenia Pitagorasa: $(2\sqrt{3})^2 + 6^2 = 12 + 36 = 48$ oraz $(4\sqrt{3})^2 = 48$. Wszystko się zgadza!'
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
title: 'Przykład 1 – Wysokość i pole trójkąta równobocznego o boku 8 cm'
intro: 'Obliczamy wysokość $h$ i pole $P$ trójkąta równobocznego o boku $a = 8\ \text{cm}$.'
steps:
  - label: 'Krok 1 – Wysokość trójkąta równobocznego'
    eq: 'h = \frac{8\sqrt{3}}{2}'
    op: 'Dzielimy $8$ przez $2$'
    why: 'Skracamy licznik i mianownik ułamka przez $2$.'
  - eq: 'h = 4\sqrt{3}\ \text{cm}'
    op: 'Podstawiamy $a = 8\ \text{cm}$ do wzoru na pole $P = \frac{a^2\sqrt{3}}{4}$'
    why: 'Znając bok trójkąta równobocznego, jego pole obliczamy bezpośrednio ze wzoru.'
  - label: 'Krok 2 – Pole trójkąta równobocznego'
    eq: 'P = \frac{8^2\sqrt{3}}{4}'
    op: 'Podnosimy $8$ do kwadratu ($8^2 = 64$)'
    why: 'Potęgowanie zawsze wykonujemy przed dzieleniem.'
  - eq: 'P = \frac{64\sqrt{3}}{4}'
    op: 'Skracamy ułamek przez $4$'
    why: '$64 : 4 = 16$, więc dostajemy wynik w najprostszej postaci.'
  - eq: 'P = 16\sqrt{3}\ \text{cm}^2'
result: 'Wysokość wynosi **$4\sqrt{3}\ \text{cm}$**, a pole **$16\sqrt{3}\ \text{cm}^2$**.'
```

### Przykład 2 – zadanie odwrotne (znasz wysokość)

```derivation
title: 'Przykład 2 – Obwód i pole trójkąta równobocznego o wysokości 5√3 cm'
intro: 'Wysokość trójkąta równobocznego wynosi $h = 5\sqrt{3}\ \text{cm}$. Najpierw wyznaczamy jego bok $a$, a potem obwód i pole.'
steps:
  - label: 'Krok 1 – Zapis równania ze wzoru na wysokość'
    eq: '\frac{a\sqrt{3}}{2} = 5\sqrt{3}'
    op: 'Dzielimy obie strony przez $\sqrt{3}$'
    why: 'Po obu stronach stoi ten sam czynnik $\sqrt{3}$, więc możemy go skreślić.'
  - eq: '\frac{a}{2} = 5'
    op: 'Mnożymy obie strony przez $2$'
    why: 'Pozbywamy się mianownika $2$ i dostajemy długość boku $a$.'
  - eq: 'a = 10\ \text{cm}'
    op: 'Obliczamy obwód trójkąta równobocznego ($Ob = 3a$)'
    why: 'Wszystkie trzy boki są równe, więc mnożymy bok przez $3$.'
  - label: 'Krok 2 – Obwód trójkąta'
    eq: 'Ob = 3 \cdot 10 = 30\ \text{cm}'
    op: 'Obliczamy pole ze wzoru $P = \frac{a^2\sqrt{3}}{4}$'
    why: 'Podstawiamy wyznaczoną długość boku $a = 10\ \text{cm}$.'
  - label: 'Krok 3 – Pole trójkąta'
    eq: 'P = \frac{10^2\sqrt{3}}{4}'
    op: 'Obliczamy $10^2 = 100$ i dzielimy przez $4$'
    why: '$100 : 4 = 25$.'
  - eq: 'P = 25\sqrt{3}\ \text{cm}^2'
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
steps:
  - label: 'Krok 1 – Wysokość rombu z trójkąta 30°–60°–90°'
    text: 'Opuszczona wysokość odcina trójkąt prostokątny o przeciwprostokątnej $10\ \text{cm}$. Bok naprzeciw $30^\circ$ ma jej połowę ($5\ \text{cm}$), a wysokość leży naprzeciw $60^\circ$, więc jest $\sqrt{3}$ razy dłuższa:'
    eq: 'h = 5\sqrt{3}\ \text{cm}'
    op: 'Podstawiamy bok $a = 10\ \text{cm}$ i wysokość $h = 5\sqrt{3}\ \text{cm}$ do wzoru $P = a \cdot h$'
    why: 'Romb jest równoległobokiem, więc jego pole to iloczyn długości boku i opuszczonej na niego wysokości.'
  - label: 'Krok 2 – Pole rombu'
    eq: 'P = 10 \cdot 5\sqrt{3}'
    op: 'Mnożymy $10$ przez $5$'
    why: 'Mnożymy liczby przed pierwiastkiem, a $\sqrt{3}$ przepisujemy bez zmian.'
  - eq: 'P = 50\sqrt{3}\ \text{cm}^2'
    note: 'Inny sposób: krótsza przekątna dzieli ten romb na dwa trójkąty równoboczne o boku $10\ \text{cm}$ (każdy o polu $25\sqrt{3}\ \text{cm}^2$), czyli razem $50\sqrt{3}\ \text{cm}^2$!'
result: 'Wysokość rombu wynosi **$5\sqrt{3}\ \text{cm}$**, a jego pole **$50\sqrt{3}\ \text{cm}^2$**.'
```

```reveal
title: Zadanie 2 – gdy wysokość równobocznego nie ma pierwiastka
prompt: 'Trójkąt równoboczny ma wysokość równą $9\ \text{cm}$. Oblicz długość boku oraz pole tego trójkąta.'
hint: 'Podstaw $h = 9$ do wzoru $\frac{a\sqrt{3}}{2} = 9$, pomnóż obie strony przez $2$, a potem podziel przez $\sqrt{3}$ i usuń niewymierność z mianownika.'
steps:
  - label: 'Krok 1 – Zapis równania ze wzoru na wysokość'
    eq: '\frac{a\sqrt{3}}{2} = 9'
    op: 'Mnożymy obie strony przez $2$'
    why: 'Pozbywamy się ułamka po lewej stronie równania.'
  - eq: 'a\sqrt{3} = 18'
    op: 'Dzielimy obie strony przez $\sqrt{3}$'
    why: 'Wyznaczamy szukaną długość boku $a$.'
  - eq: 'a = \frac{18}{\sqrt{3}}'
    op: 'Usuwamy niewymierność z mianownika (mnożymy górę i dół przez $\sqrt{3}$)'
    why: 'W mianowniku dostajemy zwykłą liczbę całkowitą $\sqrt{3} \cdot \sqrt{3} = 3$.'
  - eq: 'a = \frac{18\sqrt{3}}{3}'
    op: 'Skracamy ułamek przez $3$'
    why: '$18 : 3 = 6$, co daje prostą postać długości boku.'
  - eq: 'a = 6\sqrt{3}\ \text{cm}'
    note: 'Sprawdzenie: wysokość dla boku $6\sqrt{3}$ to $\frac{6\sqrt{3} \cdot \sqrt{3}}{2} = \frac{18}{2} = 9\ \text{cm}$ – zgadza się!'
    op: 'Obliczamy pole trójkąta ze zwykłego wzoru $P = \frac{1}{2} \cdot a \cdot h$'
    why: 'Znamy już zarówno bok $a = 6\sqrt{3}\ \text{cm}$, jak i wysokość $h = 9\ \text{cm}$, więc ten wzór jest tu najprostszy.'
  - label: 'Krok 2 – Pole trójkąta'
    eq: 'P = \frac{1}{2} \cdot 6\sqrt{3} \cdot 9'
    op: 'Dzielimy $6$ przez $2$ i mnożymy przez $9$'
    why: 'Połowa z $6\sqrt{3}$ to $3\sqrt{3}$, a $3 \cdot 9 = 27$.'
  - eq: 'P = 27\sqrt{3}\ \text{cm}^2'
result: 'Bok trójkąta ma długość **$6\sqrt{3}\ \text{cm}$**, a jego pole wynosi **$27\sqrt{3}\ \text{cm}^2$**.'
```

```reveal
title: Zadanie 3 – zjeżdżalnia pod kątem 30°
prompt: 'Prosta zjeżdżalnia na placu zabaw ma długość ślizgu $6\ \text{m}$ i jest nachylona do poziomego podłoża pod kątem $30^\circ$. Na jakiej wysokości nad ziemią znajduje się jej szczyt oraz jak długi cień rzuca na ziemię (w pionie z góry)?'
hint: 'Ślizg zjeżdżalni to przeciwprostokątna ($6\ \text{m}$), a wysokość podestu leży dokładnie naprzeciw kąta $30^\circ$!'
steps:
  - label: 'Krok 1 – Wysokość podestu (naprzeciw 30°)'
    text: 'Długość ślizgu ($6\ \text{m}$) jest przeciwprostokątną, a wysokość leży naprzeciw kąta $30^\circ$, więc stanowi jej połowę:'
    eq: 'h = 6 : 2 = 3\ \text{m}'
    op: 'Wyznaczamy długość cienia na ziemi (bok naprzeciw 60°)'
    why: 'Poziomy odcinek pod zjeżdżalnią leży naprzeciw kąta $60^\circ$, więc jest $\sqrt{3}$ razy dłuższy od wysokości.'
  - label: 'Krok 2 – Długość cienia (odcinek poziomy)'
    eq: 'd = 3\sqrt{3}\ \text{m} \approx 5{,}2\ \text{m}'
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
