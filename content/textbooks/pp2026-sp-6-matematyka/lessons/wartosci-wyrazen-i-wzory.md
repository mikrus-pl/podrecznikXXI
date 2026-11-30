---
title: "Obliczanie wartości wyrażeń i korzystanie ze wzorów"
requirements: ["kl4-6.3.2", "kl4-6.3.3"]
minutes: 45
status: szkic
goals:
  - 'obliczysz wartość liczbową wyrażenia algebraicznego po podstawieniu liczb naturalnych, ułamków i liczb ujemnych,'
  - 'unikniesz dwóch najczęstszych pułapek: zapomnienia o ukrytym znaku mnożenia oraz zgubienia nawiasu przy liczbie ujemnej,'
  - 'zastosujesz gotowe wzory do obliczeń z codziennego życia i zinterpretujesz otrzymany wynik.'
keywords: [wartość wyrażenia algebraicznego, podstawianie, liczby ujemne, ułamki, wzór, interpretacja wyniku]
---

## Otwieramy pudełko i wrzucamy konkretną liczbę

Wyobraź sobie wyrażenie algebraiczne jak maszynę liczącą z napisem na obudowie, na przykład **$3x + 5$**. Dopóki nic nie wrzucisz do otworu podpisanego $x$, maszyna czeka w gotowości. W chwili, gdy wrzucisz liczbę **$4$**, maszyna wykonuje swój przepis – mnoży przez $3$ i dodaje $5$ – a na ekranie wyświetla wynik **$17$**.

```scene
model: matematyka/wyrazenie-z-literami
title: Maszyna liczy wartość wyrażenia
caption: 'Wybierz wyrażenie i liczbę w pudełku. Gdy rachunek nie jest skończony, przycisk w scenie liczy następne działanie.'
height: 460
params: { tryb: maszyna, dzialania: '*3 +5' }
controls:
  - id: dzialania
    label: Wyrażenie
    type: choice
    options:
      - { value: '*3 +5', label: 3x + 5 }
      - { value: '*4', label: 4x }
      - { value: '*2 +3', label: 2x + 3 }
      - { value: 'a|10-', label: 10 − a }
      - { value: 'y|*3 12-', label: 12 − 3y }
      - { value: '*6 -1,5', label: '6x − 1,5' }
      - { value: 'a|*2 +6 :3', label: '(2a + 6) : 3' }
  - { id: x, label: Liczba w pudełku, type: slider, min: -6, max: 10, step: 0.5, value: 4 }
  - id: pulapka
    label: Typowy błąd
    type: choice
    options: [{ value: brak, label: ukryj }, { value: sklej, label: sklejone cyfry }, { value: nawias, label: zgubiony minus }]
steps:
  - title: Przepis na obudowie
    text: 'Maszyna z napisem $3x + 5$ liczbę z pudełka mnoży przez $3$, a potem dodaje $5$. Puste pudełko jest podpisane literą $x$.'
    focus: dzialania
    state: { dzialania: '*3 +5', litera: true, pulapka: brak }
  - title: Wrzucamy 4
    text: 'W miejsce litery wpisujemy $4$ i przywracamy kropkę: $3 \cdot 4 + 5$. Kliknij w scenie „policz” – maszyna wykona pierwsze działanie.'
    focus: pudelko
    state: { dzialania: '*3 +5', x: 4, etap: 0, pulapka: brak }
  - title: Wartość wyrażenia
    text: 'Najpierw mnożenie, potem dodawanie: $3 \cdot 4 + 5 = 12 + 5 = 17$. Liczba $17$ to **wartość** wyrażenia $3x + 5$ dla $x = 4$.'
    focus: wynik
    state: { dzialania: '*3 +5', x: 4, pulapka: brak }
  - title: 'Pułapka 1: sklejone cyfry'
    text: 'Dla $x = 7$ zapis $4x$ to $4 \cdot 7 = 28$, a nie $47$. Ukryta kropka mnożenia musi wrócić.'
    focus: zapis
    state: { dzialania: '*4', x: 7, pulapka: sklej }
  - title: 'Pułapka 2: liczba ujemna w nawiasie'
    text: 'Dla $x = -4$: $2 \cdot (-4) + 3 = -8 + 3 = -5$. Nawias chroni minus liczby z pudełka.'
    focus: zapis
    state: { dzialania: '*2 +3', x: -4, pulapka: brak }
  - title: Odejmujemy liczbę ujemną
    text: 'Dla $a = -3$ bez nawiasu wychodzi błędne $10 - 3 = 7$. Z nawiasem: $10 - (-3) = 10 + 3 = 13$.'
    focus: zapis
    state: { dzialania: 'a|10-', x: -3, pulapka: nawias }
  - title: Ułamek dziesiętny w pudełku
    text: 'Do pudełka można włożyć także ułamek: $6 \cdot 0{,}5 - 1{,}5 = 3 - 1{,}5 = 1{,}5$.'
    state: { dzialania: '*6 -1,5', x: 0.5, pulapka: brak }
  - title: Kreska ułamkowa jak nawias
    text: 'W $\frac{2a + 6}{3}$ najpierw liczymy cały licznik, potem dzielimy: $\frac{2 \cdot 4{,}5 + 6}{3} = \frac{15}{3} = 5$.'
    state: { dzialania: 'a|*2 +6 :3', x: 4.5, pulapka: brak }
parts:
  - id: pudelko
    name: Pudełko z literą
    text: 'Miejsce na liczbę. Zamknięte pudełko podpisujemy literą – to **zmienna**. Otwarte pokazuje liczbę, którą do niego włożono.'
  - id: dzialania
    name: Łańcuch działań
    text: 'Działania wykonywane po kolei na liczbie z pudełka. W okienkach – wynik po każdym działaniu albo kawałek wyrażenia.'
  - id: wynik
    name: Wynik
    text: 'To, co wychodzi z całego łańcucha: z literą w pudełku – **wyrażenie algebraiczne**, z liczbą – jego **wartość**.'
  - id: zapis
    name: Zapis
    text: 'Wyrażenie, podstawienie liczby (z kropką mnożenia i nawiasem przy liczbie ujemnej) i kolejne rachunki.'
```

Liczbę, którą otrzymujemy po wstawieniu konkretnej wartości w miejsce litery (lub liter) i wykonaniu wszystkich działań, nazywamy **wartością liczbową wyrażenia algebraicznego**.

```callout
kind: definicja
title: 'Wartość liczbowa wyrażenia algebraicznego'
text: |-
  Aby obliczyć **wartość liczbową wyrażenia algebraicznego** dla podanej wartości zmiennej:
  1. w każde miejsce, gdzie występuje litera, wpisz podaną liczbę (przywracając ukryty znak mnożenia!),
  2. wykonaj obliczenia zgodnie z kolejnością działań.

  Przykład dla $3x + 5$ i $x = 4$ – najpierw podstawiamy $4$ i mnożymy:

  $$
  3 \cdot 4 + 5 = 12 + 5
  $$

  Następnie dodajemy:

  $$
  12 + 5 = 17
  $$
```

## Dwie wielkie pułapki przy podstawianiu

Sam pomysł podstawiania jest banalnie prosty – ale dwie drobne pułapki potrafią zepsuć nawet najprostszy rachunek. Poznaj je raz na zawsze!

### Pułapka 1: Ukryty znak mnożenia musi wrócić!

W zapisie $4x$ pomiędzy $4$ a $x$ ukrywa się kropka mnożenia: $4 \cdot x$. Gdy podstawiamy $x = 7$, NIE wolno skleić cyfr w liczbę $47$ – trzeba przywrócić mnożenie:

```derivation
title: 'Pułapka 1 – Ukryty znak mnożenia'
task: '4x \quad \text{dla } x = 7'
idea: 'Zapis $4x$ to skrót od $4 \cdot x$ – między liczbą a literą ukrywa się kropka mnożenia. Po podstawieniu liczby kropka musi wrócić.'
steps:
  - eq: '4x'
    op: 'Podstawiamy $x = 7$ i dopisujemy kropkę mnożenia'
    why: 'Bez kropki cyfry $4$ i $7$ skleiłyby się w liczbę $47$ – a przecież chodzi o cztery razy siedem.'
  - eq: '4 \cdot 7 = 28'
final: '4 \cdot 7 = 28'
result: 'Wartość wyrażenia $4x$ dla $x = 7$ wynosi **$28$** (a nie $47$).'
```

### Pułapka 2: Liczby ujemne zawsze wkładaj w nawias!

Wyobraź sobie, że liczba ujemna to gorący kubek – żeby się nie poparzyć znakami, zawsze bierz ją przez „rękawicę ochronną”, czyli **nawias**! Zobacz, jak świetnie to działa w dwóch przykładach:

```derivation
title: 'Pułapka 2 – Podstawianie liczb ujemnych w nawiasach'
idea: 'Liczbę ujemną podstawiamy zawsze **w nawiasie** – nawias chroni jej minus i nie pozwala pomylić go ze znakiem odejmowania. Potem liczymy w zwykłej kolejności: najpierw mnożenie, potem dodawanie i odejmowanie.'
parts:
  - label: '1.'
    task: '2x + 3 \quad \text{dla } x = -4'
    steps:
      - eq: '2x + 3'
        op: 'Podstawiamy $x = -4$ w nawiasie i przywracamy kropkę mnożenia'
        why: 'Bez nawiasu powstałby zapis $2 \cdot -4$ – dwa znaki działań obok siebie, łatwe do pomylenia.'
      - eq: '2 \cdot (-4) + 3'
        op: 'Najpierw mnożymy $2 \cdot (-4)$'
        why: 'Mnożenie wykonujemy przed dodawaniem. Dwa razy $-4$ to $(-4) + (-4) = -8$.'
      - eq: '2 \cdot (-4) + 3 = -8 + 3'
        op: 'Dodajemy $3$ do $-8$'
        why: 'Na osi liczbowej przesuwamy się z $-8$ o $3$ kroki w prawo, w stronę zera.'
      - eq: '-8 + 3 = -5'
    final: '2 \cdot (-4) + 3 = -5'
  - label: '2.'
    task: '10 - a \quad \text{dla } a = -3'
    steps:
      - eq: '10 - a'
        op: 'Wstawiamy $a = -3$ w nawiasie'
        why: 'W wyrażeniu już jest minus odejmowania, a liczba $a$ ma swój własny minus – nawias pilnuje obu!'
      - eq: '10 - (-3)'
        op: 'Zamieniamy odjęcie liczby ujemnej na dodawanie'
        why: 'Odjąć $-3$ to dodać liczbę przeciwną, $3$. Na osi widać to wprost: różnica to odległość od $-3$ do $10$, czyli $3$ kroki do zera i jeszcze $10$.'
      - eq: '10 - (-3) = 10 + 3 = 13'
        note: 'Bez nawiasu łatwo byłoby napisać błędne $10 - 3 = 7$.'
    final: '10 - (-3) = 13'
result: 'Nawias przy liczbie ujemnej chroni znaki – bez niego łatwo zgubić minus albo pomylić go ze znakiem odejmowania.'
```

```callout
kind: zapamietaj
title: 'Trzy żelazne zasady podstawiania'
text: |-
  - **Przywróć ukrytą kropkę:** $5x$ dla $x = 2$ to $5 \cdot 2 = 10$ (nie $52$).
  - **Liczbę ujemną zawsze wpisuj w nawias:** w $12 - 3y$ dla $y = -4$ piszemy $12 - 3 \cdot (-4)$; mnożenie daje $-12$, a $12 - (-12)$ zamienia się w $12 + 12$, czyli $24$.
  - **Pilnuj kolejności działań:** najpierw nawiasy i potęgi, potem mnożenie i dzielenie, a na końcu dodawanie i odejmowanie.
```

## Ułamki zwykłe, dziesiętne i dwie litery naraz

W miejsce liter możesz wstawiać dowolne liczby wymierne – także ułamki zwykłe i dziesiętne. Często zdarza się, że wyrażenie zawiera więcej niż jedną literę, np. $a$ i $b$. Wtedy każdą literę zamieniamy na przypisaną jej liczbę!

Sprawdź kilka wzorcowych obliczeń w tabeli:

| Wyrażenie | Podstawiane liczby | Zapis z podstawieniem | Wynik |
| :--- | :--- | :--- | ---: |
| $6x - 1{,}5$ | $x = 0{,}5$ | $6 \cdot 0{,}5 - 1{,}5$ | $1{,}5$ |
| $\frac{3}{4}a + 2$ | $a = 8$ | $\frac{3}{4} \cdot 8 + 2$ | $8$ |
| $5x - 7$ | $x = -2$ | $5 \cdot (-2) - 7$ | $-17$ |
| $\frac{2a + 6}{3}$ | $a = 4{,}5$ | $\frac{2 \cdot 4{,}5 + 6}{3}$ | $5$ |
| $4p - 2q$ | $p = \frac{3}{2},\ q = -1$ | $4 \cdot \frac{3}{2} - 2 \cdot (-1)$ | $8$ |

Zobacz dokładnie dwa ostatnie obliczenia z tabeli rozpisane wiersz po wierszu:

```derivation
title: 'Obliczanie wyrażeń z kreską ułamkową i dwiema literami'
idea: 'Podstawiamy liczby w miejsce liter (ujemne w nawiasie) i liczymy w kolejności działań. Kreska ułamkowa działa jak nawias: najpierw cały licznik, dopiero potem dzielenie.'
parts:
  - label: 'a)'
    task: '\frac{2a + 6}{3} \quad \text{dla } a = 4{,}5'
    steps:
      - eq: '\frac{2 \cdot 4{,}5 + 6}{3}'
        op: 'W liczniku najpierw mnożymy $2 \cdot 4{,}5$, potem dodajemy $6$'
        why: 'Kreska ułamkowa działa jak nawias – najpierw obliczamy cały licznik. A w nim, jak zawsze, mnożenie przed dodawaniem.'
      - eq: '\frac{2 \cdot 4{,}5 + 6}{3} = \frac{9 + 6}{3} = \frac{15}{3}'
        op: 'Dzielimy licznik przez mianownik'
        why: 'Kreska ułamkowa oznacza dzielenie: $\frac{15}{3}$ to $15 : 3$.'
      - eq: '\frac{15}{3} = 15 : 3 = 5'
    final: '\frac{2 \cdot 4{,}5 + 6}{3} = 5'
  - label: 'b)'
    task: '4p - 2q \quad \text{dla } p = \frac{3}{2},\ q = -1'
    steps:
      - eq: '4 \cdot \frac{3}{2} - 2 \cdot (-1)'
        op: 'Wykonujemy oba mnożenia'
        why: 'W pierwszym skracamy $4$ z mianownikiem $2$: $4 \cdot \frac{3}{2} = 2 \cdot 3 = 6$. W drugim $2 \cdot (-1) = -2$.'
      - eq: '4 \cdot \frac{3}{2} - 2 \cdot (-1) = 6 - (-2)'
        op: 'Zamieniamy odjęcie liczby ujemnej na dodawanie'
        why: 'Odjąć $-2$ to dodać liczbę przeciwną, $2$ – podwójny minus zamienia się w plus.'
      - eq: '6 - (-2) = 6 + 2 = 8'
    final: '4 \cdot \frac{3}{2} - 2 \cdot (-1) = 8'
```

```callout
kind: wskazowka
title: 'Długa kreska ułamkowa działa jak nawias'
text: |-
  W wyrażeniu $\frac{2a + 6}{3}$ najpierw obliczamy cały **licznik** ($2a + 6$), a dopiero otrzymany wynik dzielimy przez mianownik $3$.
```

## Wynik to nie tylko liczba – sprawdź, co oznacza w zadaniu!

Obliczenie wartości wzoru nabiera prawdziwego sensu dopiero wtedy, gdy zinterpretujemy otrzymaną liczbę w kontekście świata rzeczywistego. Zobacz dwa przykłady!

### Przykład 1: Temperatura w górach (wynik ujemny ma sens!)

```scene
model: matematyka/wyrazenie-z-literami
title: Temperatura w górach ze wzoru
caption: 'Przesuń suwak wysokości. Każdy kilometr w górę to 6 °C mniej; wynik poniżej zera oznacza mróz.'
height: 460
params: { tryb: maszyna, dzialania: 'T=h|*6 14-', jedn: '°C', podpis: temperatura }
controls:
  - id: dzialania
    label: Temperatura w mieście
    type: choice
    options: [{ value: 'T=h|*6 14-', label: '14 °C' }, { value: 'T=h|*6 10-', label: '10 °C' }]
  - { id: x, label: 'Wysokość h (km)', type: slider, min: 0, max: 3, step: 0.5, value: 0 }
steps:
  - title: Na dole, w mieście
    text: 'Dla $h = 0$: $T = 14 - 6 \cdot 0 = 14$, czyli $14^\circ\text{C}$ – tyle pokazuje termometr w Zakopanem.'
    focus: pudelko
    state: { dzialania: 'T=h|*6 14-', x: 0 }
  - title: Kilometr wyżej
    text: 'Dla $h = 1$ najpierw mnożenie $6 \cdot 1 = 6$, potem odejmowanie: $14 - 6 = 8$, czyli $8^\circ\text{C}$.'
    focus: dzialania
    state: { dzialania: 'T=h|*6 14-', x: 1 }
  - title: Trzy kilometry
    text: 'Dla $h = 3$: $14 - 6 \cdot 3 = 14 - 18 = -4$. Wynik ujemny to mróz $-4^\circ\text{C}$, choć w mieście jest ciepło.'
    focus: wynik
    state: { dzialania: 'T=h|*6 14-', x: 3 }
  - title: Inny dzień
    text: 'W mieście $10^\circ\text{C}$, wysokość $2{,}5\ \text{km}$: $10 - 6 \cdot 2{,}5 = 10 - 15 = -5$, czyli $-5^\circ\text{C}$.'
    focus: zapis
    state: { dzialania: 'T=h|*6 10-', x: 2.5 }
parts:
  - id: pudelko
    name: Wysokość h
    text: 'Pudełko $h$ – o ile kilometrów wznosimy się ponad miasto.'
  - id: dzialania
    name: Łańcuch wzoru
    text: 'Najpierw $6 \cdot h$ (o tyle stopni chłodniej), potem odejmujemy to od temperatury w mieście.'
  - id: wynik
    name: Temperatura T
    text: 'Wynik w stopniach Celsjusza. Liczba ujemna oznacza mróz.'
  - id: zapis
    name: Zapis
    text: 'Wzór, podstawienie wysokości i kolejne rachunki.'
```

W dolnych warstwach atmosfery wraz ze wzrostem wysokości powietrze robi się coraz chłodniejsze – w przybliżeniu o $6^\circ\text{C}$ na każdy kilometr w górę. Temperaturę $T$ (w stopniach Celsjusza) na wysokości $h$ kilometrów ponad miastem można oszacować wzorem:

$$
T = T_0 - 6h
$$

gdzie $T_0$ to temperatura w mieście na dole. Zobacz dwa obliczenia dla różnych dni i wysokości:

```derivation
title: 'Przykład 1 – Temperatura w górach'
idea: 'Wzór $T = T_0 - 6h$ mówi: z każdym kilometrem w górę robi się o $6^\circ\text{C}$ chłodniej. Podstawiamy temperaturę w mieście $T_0$ i wysokość $h$, a potem liczymy w kolejności działań – najpierw mnożenie.'
parts:
  - label: 'Dzień 1: w mieście $T_0 = 14^\circ\text{C}$, wysokość $h = 3\text{ km}$'
    steps:
      - eq: 'T_1 = 14 - 6 \cdot 3'
        op: 'Najpierw wykonujemy mnożenie $6 \cdot 3$'
        why: 'Mnożenie ma pierwszeństwo przed odejmowaniem – na $3\text{ km}$ robi się chłodniej o $18^\circ\text{C}$.'
      - eq: 'T_1 = 14 - 18'
        op: 'Odejmujemy $18$ od $14$'
        why: 'Odejmujemy więcej, niż mamy: $14$ stopni zabiera nas do zera, a brakujące $4$ stopnie schodzą poniżej zera.'
      - eq: 'T_1 = -4^\circ\text{C}'
        note: 'Wynik $-4^\circ\text{C}$ oznacza mróz na wysokości $3\text{ km}$, mimo że w mieście jest przyjemnie ciepło!'
    final: 'T_1 = -4^\circ\text{C}'
  - label: 'Dzień 2: w mieście $T_0 = 10^\circ\text{C}$, wysokość $h = 2{,}5\text{ km}$'
    steps:
      - eq: 'T_2 = 10 - 6 \cdot 2{,}5'
        op: 'Mnożymy $6 \cdot 2{,}5$'
        why: 'Sześć razy $2$ to $12$, a sześć połówek to $3$ – razem $15$.'
      - eq: 'T_2 = 10 - 15'
        op: 'Odejmujemy $15$ od $10$'
        why: 'Znów odejmujemy więcej, niż mamy: $10$ stopni do zera i jeszcze $5$ poniżej zera.'
      - eq: 'T_2 = -5^\circ\text{C}'
    final: 'T_2 = -5^\circ\text{C}'
result: 'Wynik ujemny w tym wzorze ma jak najbardziej realny sens – oznacza temperaturę poniżej zera (mróz).'
```

### Przykład 2: Porównywanie dwóch ofert druku zdjęć

Dwa punkty fotograficzne wyceniają odbitki według różnych wzorów, gdzie $n$ to liczba zdjęć:
- Sklep A: $K_A = 1{,}20n + 8$ (tańsze zdjęcie, ale płatna dostawa $8\ \text{zł}$),
- Sklep B: $K_B = 1{,}80n$ (droższe zdjęcie, ale darmowa dostawa).

Sprawdźmy oba wzory dla **$n = 10$** zdjęć i dla **$n = 20$** zdjęć:

```derivation
title: 'Przykład 2 – Który punkt fotograficzny wygrywa?'
idea: 'Do każdego wzoru podstawiamy liczbę zdjęć $n$ i liczymy w kolejności działań: najpierw mnożenie, potem dodawanie. W Sklepie A do kosztu zdjęć zawsze doliczamy stałą dostawę $8\text{ zł}$ – tyle samo przy każdej liczbie zdjęć.'
parts:
  - label: 'Sklep A, $n = 10$ zdjęć'
    steps:
      - eq: 'K_A = 1{,}20 \cdot 10 + 8'
        op: 'Mnożymy $1{,}20 \cdot 10$'
        why: 'Mnożenie przez $10$ przesuwa przecinek o jedno miejsce w prawo – same zdjęcia kosztują $12\text{ zł}$.'
      - eq: 'K_A = 12 + 8 = 20\text{ zł}'
    final: 'K_A = 20\text{ zł}'
  - label: 'Sklep B, $n = 10$ zdjęć'
    steps:
      - eq: 'K_B = 1{,}80 \cdot 10 = 18\text{ zł}'
        note: 'Przy małym zamówieniu ($10$ zdjęć) wygrywa **Sklep B** – jest taniej o $2\text{ zł}$.'
    final: 'K_B = 18\text{ zł}'
  - label: 'Sklep A, $n = 20$ zdjęć'
    steps:
      - eq: 'K_A = 1{,}20 \cdot 20 + 8'
        op: 'Mnożymy $1{,}20 \cdot 20$'
        why: 'Razy $20$ to razy $2$ i jeszcze razy $10$: $1{,}20 \cdot 2 = 2{,}40$, a razy $10$ daje $24\text{ zł}$ za zdjęcia. Dostawa $8\text{ zł}$ zostaje taka sama.'
      - eq: 'K_A = 24 + 8 = 32\text{ zł}'
    final: 'K_A = 32\text{ zł}'
  - label: 'Sklep B, $n = 20$ zdjęć'
    steps:
      - eq: 'K_B = 1{,}80 \cdot 20 = 36\text{ zł}'
        note: 'Przy większym zamówieniu ($20$ zdjęć) wygrywa **Sklep A** – jest taniej o $4\text{ zł}$!'
    final: 'K_B = 36\text{ zł}'
result: 'Dla $10$ zdjęć bardziej opłaca się **Sklep B** ($18\text{ zł}$), a dla $20$ zdjęć **Sklep A** ($32\text{ zł}$). Każde zdjęcie w Sklepie A jest tańsze o $0{,}60\text{ zł}$ – przy $20$ zdjęciach ta oszczędność ($12\text{ zł}$) przewyższa już dostawę $8\text{ zł}$.'
```

```steps
title: 'Jak mądrze korzystać ze wzoru w zadaniu praktycznym?'
steps:
  - icon: '🏷️'
    title: 'Sprawdź znaczenie każdej litery i jednostki'
    text: 'Upewnij się, czy czas $t$ ma być w godzinach czy minutach, a długość w centymetrach czy metrach. W razie potrzeby najpierw zamień jednostki.'
  - icon: '📥'
    title: 'Podstaw dane liczby w miejsce liter'
    text: 'Pamiętaj o ukrytym znaku mnożenia i o nawiasach przy liczbach ujemnych.'
  - icon: '🧮'
    title: 'Policz uważnie według kolejności działań'
    text: 'Zapisuj kolejne linijki jedna pod drugą – wtedy od razu wyłapiesz ewentualną pomyłkę rachunkową.'
  - icon: '💬'
    title: 'Przeczytaj wynik pełnym zdaniem'
    text: 'Dopisz jednostkę i oceń, czy wynik ma sens w danej sytuacji (np. czy mróz $-4^\circ\text{C}$ w górach jest realistyczny, albo która oferta jest tańsza).'
done: 'Wzór nie ma już przed Tobą żadnych tajemnic!'
```

## Poćwicz w praktyce

```match
title: 'Połącz wyrażenie (z podaną liczbą) z jego wartością liczbową'
pairs:
  - { left: '$4x - 5$ dla $x = 3$', right: '$7$' }
  - { left: '$4x - 5$ dla $x = -2$', right: '$-13$' }
  - { left: '$10 - 2a$ dla $a = -3$', right: '$16$' }
  - { left: '$\frac{1}{2}m + 4$ dla $m = 8$', right: '$8$' }
  - { left: '$3(k + 2)$ dla $k = -5$', right: '$-9$' }
  - { left: '$2{,}5t - 1$ dla $t = 4$', right: '$9$' }
```

```reveal
title: 'Zadanie 1 – trening z ujemnymi i ułamkami'
prompt: 'Oblicz wartość wyrażenia $6a - 4b$ dla: a) $a = 2$, $b = 5$; b) $a = -3$, $b = -2$; c) $a = \frac{1}{3}$, $b = 0{,}5$.'
hint: 'W podpunkcie b wpisz obie liczby ujemne w nawiasy: $6 \cdot (-3) - 4 \cdot (-2)$. W podpunkcie c policz osobno $6 \cdot \frac{1}{3}$ oraz $4 \cdot 0{,}5$.'
idea: 'Podstawiamy liczby w miejsce liter – ujemne w nawiasie – i liczymy w kolejności działań: najpierw oba mnożenia, potem odejmowanie.'
parts:
  - label: 'a) $a = 2$, $b = 5$'
    steps:
      - eq: '6 \cdot 2 - 4 \cdot 5 = 12 - 20'
        op: 'Odejmujemy $20$ od $12$'
        why: 'Odejmujemy więcej, niż mamy: $12$ zabiera nas do zera, a brakujące $8$ schodzi poniżej zera – wynik jest ujemny.'
      - eq: '12 - 20 = -8'
    final: '6 \cdot 2 - 4 \cdot 5 = -8'
  - label: 'b) $a = -3$, $b = -2$'
    steps:
      - eq: '6 \cdot (-3) - 4 \cdot (-2)'
        op: 'Wykonujemy oba mnożenia'
        why: 'Liczba dodatnia razy ujemna daje wynik ujemny: sześć razy po $-3$ to $-18$, a cztery razy po $-2$ to $-8$.'
      - eq: '6 \cdot (-3) - 4 \cdot (-2) = -18 - (-8)'
        op: 'Zamieniamy odjęcie $-8$ na dodanie $8$'
        why: 'Odjąć liczbę ujemną to dodać liczbę do niej przeciwną – dwa minusy obok siebie zamieniają się w plus.'
      - eq: '-18 - (-8) = -18 + 8'
        op: 'Dodajemy liczby o różnych znakach'
        why: 'Z $-18$ idziemy na osi $8$ kroków w prawo, w stronę zera. Do zera nie dochodzimy, bo $18 > 8$ – wynik jest ujemny.'
      - eq: '-18 + 8 = -10'
    final: '6 \cdot (-3) - 4 \cdot (-2) = -10'
  - label: 'c) $a = \frac{1}{3}$, $b = 0{,}5$'
    steps:
      - eq: '6 \cdot \frac{1}{3} - 4 \cdot 0{,}5'
        op: 'Obliczamy oba iloczyny'
        why: 'Razy $\frac{1}{3}$ to trzecia część: jedna trzecia z $6$ to $2$. Razy $0{,}5$ to połowa: połowa z $4$ to także $2$.'
      - eq: '6 \cdot \frac{1}{3} - 4 \cdot 0{,}5 = 2 - 2 = 0'
    final: '6 \cdot \frac{1}{3} - 4 \cdot 0{,}5 = 0'
```

```reveal
title: 'Zadanie 2 – pole trójkąta ze wzoru'
prompt: 'Pole trójkąta obliczamy ze wzoru $P = \frac{a \cdot h}{2}$, gdzie $a$ to długość podstawy, a $h$ to wysokość opuszczona na tę podstawę. Oblicz pole trójkąta, gdy: a) $a = 7\ \text{cm}$, $h = 4\ \text{cm}$; b) $a = 5{,}4\ \text{cm}$, $h = 5\ \text{cm}$.'
hint: 'Najpierw pomnóż $a \cdot h$, a potem wynik podziel przez $2$ (albo skróć przed mnożeniem parzystą liczbę z dwójką w mianowniku).'
idea: 'Podstawiamy długość podstawy i wysokość do wzoru. Kreska ułamkowa działa jak nawias: najpierw liczymy licznik $a \cdot h$, potem dzielimy przez $2$. Pole wychodzi w $\text{cm}^2$, bo mnożymy centymetry przez centymetry.'
parts:
  - label: 'a) $a = 7\text{ cm}$, $h = 4\text{ cm}$'
    steps:
      - eq: 'P_a = \frac{7 \cdot 4}{2} = \frac{28}{2}'
        op: 'Dzielimy przez $2$'
      - eq: 'P_a = 14\text{ cm}^2'
    final: 'P_a = 14\text{ cm}^2'
  - label: 'b) $a = 5{,}4\text{ cm}$, $h = 5\text{ cm}$'
    steps:
      - eq: 'P_b = \frac{5{,}4 \cdot 5}{2}'
        op: 'Mnożymy w liczniku ($5 \cdot 5 + 0{,}4 \cdot 5$)'
        why: 'Rozbijamy $5{,}4$ na $5 + 0{,}4$ i każdą część mnożymy przez $5$: $25 + 2 = 27$. (Można też najpierw podzielić $5{,}4 : 2 = 2{,}7$, a potem pomnożyć $2{,}7 \cdot 5$).'
      - eq: 'P_b = \frac{27}{2}'
        op: 'Dzielimy $27$ przez $2$'
        why: 'Połowa z $26$ to $13$, a połowa z pozostałej jedynki to $0{,}5$ – razem $13{,}5$.'
      - eq: 'P_b = 13{,}5\text{ cm}^2'
    final: 'P_b = 13{,}5\text{ cm}^2'
```

```reveal
title: 'Zadanie 3 – kieszonkowe i abonament na rolki'
prompt: 'Na krytym torze wrotkarskim można wybrać bilet pojedynczy ($18\ \text{zł}$ za wejście) albo kartę klubową: $30\ \text{zł}$ opłaty miesięcznej plus $12\ \text{zł}$ za każde wejście ($K = 12n + 30$). Sprawdź, która opcja bardziej się opłaca, jeśli w miesiącu planujesz: a) $4$ wizyty, b) $6$ wizyt, c) $5$ wizyt.'
hint: 'Porównaj dla każdego $n$ wartość $18n$ z wartością $12n + 30$.'
idea: 'Dla każdej liczby wizyt $n$ liczymy dwa koszty: bilety pojedyncze $18n$ i kartę klubową $K = 12n + 30$. W karcie najpierw obliczamy koszt wejść, potem doliczamy stałą opłatę miesięczną – tak każe kolejność działań.'
parts:
  - label: 'a) $n = 4$ wizyty'
    idea: 'Bilety pojedyncze: $18 \cdot 4 = 72\text{ zł}$. Liczymy koszt karty klubowej.'
    steps:
      - eq: 'K = 12 \cdot 4 + 30'
        op: 'Mnożymy $12 \cdot 4$ i dodajemy $30$'
      - eq: 'K = 48 + 30 = 78\text{ zł}'
        note: '**Lepiej wybrać bilety pojedyncze** ($72\text{ zł}$ – taniej o $6\text{ zł}$).'
    final: '78\text{ zł} > 72\text{ zł}'
  - label: 'b) $n = 6$ wizyt'
    idea: 'Bilety pojedyncze: $18 \cdot 6 = 108\text{ zł}$. Liczymy koszt karty klubowej.'
    steps:
      - eq: 'K = 12 \cdot 6 + 30'
        op: 'Mnożymy $12 \cdot 6$ i dodajemy $30$'
      - eq: 'K = 72 + 30 = 102\text{ zł}'
        note: '**Lepiej wybrać kartę klubową** ($102\text{ zł}$ – taniej o $6\text{ zł}$).'
    final: '102\text{ zł} < 108\text{ zł}'
  - label: 'c) $n = 5$ wizyt'
    idea: 'Bilety pojedyncze: $18 \cdot 5 = 90\text{ zł}$. Liczymy koszt karty klubowej.'
    steps:
      - eq: 'K = 12 \cdot 5 + 30'
        op: 'Mnożymy $12 \cdot 5$ i dodajemy $30$'
      - eq: 'K = 60 + 30 = 90\text{ zł}'
        note: '**Obie opcje kosztują dokładnie tyle samo ($90\text{ zł}$)!**'
    final: '90\text{ zł} = 90\text{ zł}'
result: 'Na każdym wejściu karta oszczędza $18 - 12 = 6\text{ zł}$, a opłata $30\text{ zł}$ zwraca się po $30 : 6 = 5$ wizytach. Dlatego przy $4$ wizytach lepsze są **bilety pojedyncze**, przy $6$ – **karta klubowa**, a przy **$5$ wizytach** obie opcje kosztują po **$90\text{ zł}$**.'
```

## Sprawdź się

```quiz
title: 'Wartości wyrażeń i wzory'
questions:
  - question: 'Jaka jest wartość wyrażenia $3x + 2$ dla $x = 5$?'
    options:
      - text: '$17$'
        correct: true
      - text: '$37$'
        feedback: 'Uwaga na ukryty znak mnożenia! $3x$ oznacza $3 \cdot x$, czyli $3 \cdot 5 = 15$, a nie $35$.'
      - text: '$21$'
        feedback: 'Najpierw mnożymy $3 \cdot 5 = 15$, a dopiero potem dodajemy $2$.'
      - text: '$10$'
        feedback: 'Sprawdź: $3 \cdot 5$ to $15$, a nie $8$.'
    explanation: |
      Podstawiamy $x = 5$ i najpierw wykonujemy mnożenie:

      $$
      3 \cdot 5 + 2 = 15 + 2
      $$

      Dodajemy:

      $$
      15 + 2 = 17
      $$
  - question: 'Ile wynosi wartość wyrażenia $8 - 2a$ dla $a = -3$?'
    options:
      - text: '$14$'
        correct: true
      - text: '$2$'
        feedback: 'Pamiętaj o nawiasie przy liczbie ujemnej: $2 \cdot (-3)$ daje $-6$, więc odejmujemy $-6$ od $8$, czyli liczymy $8 + 6$, a nie $8 - 6$!'
      - text: '$-18$'
        feedback: 'Zgodnie z kolejnością działań najpierw wykonujemy mnożenie $2 \cdot (-3) = -6$, a dopiero potem odejmowanie od $8$.'
      - text: '$-14$'
        feedback: 'Sprawdź znaki: $8 - (-6)$ daje wynik dodatni.'
    explanation: |
      Wstawiamy $a = -3$ w nawiasie i najpierw wykonujemy mnożenie ($2 \cdot (-3) = -6$):

      $$
      8 - 2 \cdot (-3) = 8 - (-6)
      $$

      Zamieniamy podwójny minus na plus:

      $$
      8 - (-6) = 8 + 6
      $$

      Dodajemy:

      $$
      8 + 6 = 14
      $$
  - question: 'Oblicz wartość wyrażenia $\frac{3}{5}k + 1{,}2$ dla $k = 10$.'
    options:
      - text: '$7{,}2$'
        correct: true
      - text: '$6{,}2$'
        feedback: 'Sprawdź obliczenie: $\frac{3}{5} \cdot 10 = 6$, a $6 + 1{,}2 = 7{,}2$.'
      - text: '$16{,}2$'
        feedback: 'Pamiętaj: $\frac{3}{5} \cdot 10$ to $\frac{30}{5}$, czyli $6$, nie $15$.'
      - text: '$7{,}5$'
        feedback: 'Dodajemy $1{,}2$, więc część dziesiętna wyniku to $2$, nie $5$.'
    explanation: |
      Najpierw mnożymy ułamek przez $10$:

      $$
      \frac{3}{5} \cdot 10 = 6
      $$

      Dodajemy $1{,}2$:

      $$
      6 + 1{,}2 = 7{,}2
      $$
  - question: 'Wartość wyrażenia $5(m - 4)$ dla $m = 1$ jest równa:'
    options:
      - text: '$-15$'
        correct: true
      - text: '$1$'
        feedback: 'Najpierw policz działanie w nawiasie: $1 - 4 = -3$, a potem pomnóż przez $5$.'
      - text: '$15$'
        feedback: 'Uwaga na znak! $1 - 4 = -3$, a $5 \cdot (-3)$ jest liczbą ujemną.'
      - text: '$-19$'
        feedback: 'Liczba $5$ mnoży cały nawias $(1 - 4)$, nie tylko samą jedynkę.'
    explanation: |
      Najpierw obliczamy działanie w nawiasie:

      $$
      1 - 4 = -3
      $$

      Następnie mnożymy wynik przez $5$:

      $$
      5 \cdot (-3) = -15
      $$
  - question: 'Wzór $T = 12 - 6h$ określa temperaturę w stopniach Celsjusza na wysokości $h\ \text{km}$ nad ziemią. Co oznacza wartość otrzymana dla $h = 2{,}5$?'
    options:
      - text: 'Na wysokości $2{,}5\ \text{km}$ temperatura wynosi $-3^\circ\text{C}$ (panuje mróz).'
        correct: true
      - text: 'Na wysokości $2{,}5\ \text{km}$ temperatura wynosi $+3^\circ\text{C}$.'
        feedback: 'Policz uważnie: $6 \cdot 2{,}5 = 15$, a $12 - 15 = -3$.'
      - text: 'Na wysokości $2{,}5\ \text{km}$ temperatura wynosi $15^\circ\text{C}$.'
        feedback: '$15^\circ\text{C}$ to tylko spadek temperatury – trzeba go odjąć od $12^\circ\text{C}$.'
      - text: 'Taki wynik jest niemożliwy, bo temperatura nie może być ujemna.'
        feedback: 'Temperatura w stopniach Celsjusza jak najbardziej może być ujemna – oznacza po prostu mróz poniżej zera!'
    explanation: |
      Podstawiamy $h = 2{,}5$ i najpierw wykonujemy mnożenie:

      $$
      T = 12 - 6 \cdot 2{,}5
      $$

      $$
      T = 12 - 15
      $$

      Odejmujemy:

      $$
      T = -3^\circ\text{C}
      $$
```

## Podsumowanie

- **Wartość liczbowa wyrażenia** to wynik otrzymany po podstawieniu konkretnych liczb w miejsce liter i wykonaniu działań.
- Zawsze przywracaj ukryty znak mnożenia: dla $x = 6$ zapis $4x$ oznacza $4 \cdot 6 = 24$, a nie $46$.
- Liczby ujemne zawsze wstawiaj w **nawiasach**, żeby nie zgubić znaku (np. $10 - (-3) = 13$).
- Przestrzegaj kolejności działań i pamiętaj, że długa kreska ułamkowa grupuje cały licznik i cały mianownik.
- W zadaniach praktycznych zawsze na końcu sprawdź jednostkę i wyjaśnij, co otrzymana liczba oznacza w opisywanej sytuacji.
