---
title: Skracanie i rozszerzanie ułamków zwykłych
requirements: ["kl4-6.IV.3"]
minutes: 45
status: szkic
goals:
  - rozszerzysz i skrócisz ułamek zwykły, wyjaśniając, dlaczego jego wartość się nie zmienia,
  - doprowadzisz ułamek do postaci nieskracalnej za pomocą NWD lub cech podzielności,
  - rozpoznasz ułamki równe i unikniesz błędu dodawania do licznika i mianownika.
keywords: [skracanie ułamków, rozszerzanie ułamków, ułamek nieskracalny, ułamki równe, NWD]
---

## Dwie pizze, różne cięcia – ta sama ilość

Nina i Bartek zamówili dwie identyczne pizze. Nina pokroiła swoją na **4 równe** kawałki i zjadła **3** z nich ($\frac{3}{4}$ pizzy). Bartek poprosił o drobniejsze cięcie: jego pizzę pokrojono na **8 równych** kawałków, a on zjadł **6** ($\frac{6}{8}$ pizzy).

Kto zjadł więcej? Wyobraź sobie, że każdy z 4 kawałków pizzy Niny przecinasz nożem dokładnie na pół. Pizza nie urosła ani nie zmalała – zmieniła się tylko **liczba kawałków** i ich **wielkość**! Z 3 dużych kawałków zrobiło się 6 mniejszych, a z 4 wszystkich kawałków zrobiło się 8.

$$
\frac{3}{4} = \frac{3 \cdot 2}{4 \cdot 2} = \frac{6}{8}
$$

Sprawdź to na interaktywnej pizzy – zamaluj na 8 kawałkach dokładnie tyle, ile wynosi $\frac{3}{4}$!

```fraction
title: Laboratorium – pizza Bartka
task: 'Pizza ma 8 kawałków. Zamaluj dokładnie tyle kawałków, aby otrzymać ułamek równy $\frac{3}{4}$.'
denominator: 8
shape: circle
lockDenominator: true
target:
  numerator: 3
  denominator: 4
```

Zamiast pizzy weź prostokąt: dokładaj i zdejmuj cięcia, a potem sprawdź, czy zamalowana część się zmieniła.

```scene
model: matematyka/wspolny-mianownik
title: Dokładamy i zdejmujemy cięcia
caption: Suwak „Każdą część tniemy na” dokłada poziome cięcia. Zamalowana część za każdym razem zostaje taka sama.
height: 440
params: { tryb: rozszerz }
controls:
  - { id: l1, label: Licznik, type: slider, min: 1, max: 7, value: 3 }
  - { id: m1, label: Mianownik, type: slider, min: 2, max: 8, value: 4 }
  - { id: k, label: Każdą część tniemy na, type: slider, min: 1, max: 6, value: 2 }
steps:
  - title: Trzy czwarte
    text: 'Prostokąt pocięto pionowo na **4 równe** paski i zamalowano **3**. To $\frac{3}{4}$ – tyle, ile zjadła Nina.'
    state: { l1: 3, m1: 4, k: 1 }
  - title: Każdy pasek tniemy na pół
    text: 'Dokładamy jedno poziome cięcie. Każdy z 4 pasków rozpada się na **2** kawałki. Kawałków jest $4 \cdot 2 = 8$, zamalowanych $3 \cdot 2 = 6$. Zamalowana część się nie zmieniła: $\frac{3}{4} = \frac{6}{8}$.'
    state: { l1: 3, m1: 4, k: 2 }
    focus: nowe-ciecia
  - title: Rozszerzamy 2/5
    text: 'Teraz $\frac{2}{5}$. Każdy z 5 pasków tniemy na **3**: kawałków jest $5 \cdot 3 = 15$, zamalowanych $2 \cdot 3 = 6$. Zatem $\frac{2}{5} = \frac{6}{15}$.'
    state: { l1: 2, m1: 5, k: 3 }
  - title: Skracanie – w drugą stronę
    text: 'Tu widać $\frac{18}{24}$: 4 paski, a każdy pocięty na 6 kawałków. Zamalowanych jest $3 \cdot 6 = 18$ z $4 \cdot 6 = 24$.'
    state: { l1: 3, m1: 4, k: 6 }
  - title: Zdejmujemy co drugie cięcie
    text: 'Zdejmujemy co drugie poziome cięcie – po dwa kawałki sklejają się w jeden. Licznik i mianownik dzielimy przez $2$: $\frac{18}{24} = \frac{9}{12}$.'
    state: { l1: 3, m1: 4, k: 3 }
  - title: Zdejmujemy resztę
    text: 'Zdejmujemy pozostałe poziome cięcia (dzielimy przez $3$): $\frac{9}{12} = \frac{3}{4}$. Więcej cięć zdjąć się nie da – $\frac{3}{4}$ to ułamek nieskracalny. Zamalowana część przez cały czas była ta sama.'
    state: { l1: 3, m1: 4, k: 1 }
parts:
  - id: ulamek
    name: Prostokąt z ułamkiem
    text: 'Pionowe paski to mianownik ułamka, zamalowane paski to licznik.'
  - id: nowe-ciecia
    name: Dołożone cięcia
    text: 'Przerywane linie dzielą **każdy** pasek na tyle samo kawałków. Licznik i mianownik mnożą się przez tę samą liczbę – to jest **rozszerzanie**. Zdejmowanie cięć to **skracanie**.'
  - id: zapis
    name: Zapis
    text: 'Licznik i mianownik mnożymy przez tę samą liczbę: przez tyle, na ile kawałków tniemy każdy pasek.'
```

## Rozszerzanie i skracanie – dwa kierunki tej samej drogi

To, co właśnie zobaczyliśmy z pizzą, ma w matematyce dwie proste nazwy.

```callout
kind: definicja
title: Rozszerzanie i skracanie ułamka
text: '**Rozszerzanie ułamka** polega na pomnożeniu licznika i mianownika przez tę samą liczbę naturalną różną od zera (tniemy kawałki drobniej). **Skracanie ułamka** polega na podzieleniu licznika i mianownika przez ich wspólny dzielnik większy od 1 (sklejamy drobne kawałki w większe). W obu przypadkach **wartość ułamka się nie zmienia**!'
```

Dlaczego rozszerzanie nie zmienia wartości liczby? Spójrz: gdy mnożysz licznik i mianownik np. przez $3$, w gruncie rzeczy mnożysz cały ułamek przez $\frac{3}{3}$, czyli po prostu przez **$1$**! A mnożenie przez $1$ nigdy nie zmienia liczby.

```derivation
title: Rozszerzanie i skracanie – przykłady
parts:
  - label: 'a) Rozszerzanie'
    task: '\frac{2}{5} = \frac{?}{15}'
    idea: 'Mianownik ma urosnąć z $5$ do $15$, czyli $3$ razy, bo $15 : 5 = 3$. Licznik mnożymy przez tę samą liczbę $3$.'
    steps:
      - eq: '\frac{2}{5} = \frac{2 \cdot 3}{5 \cdot 3}'
        op: 'Liczymy licznik i mianownik'
        why: 'Wartość ułamka się nie zmienia – każdy kawałek tniemy tylko na $3$ mniejsze.'
    final: '\frac{2}{5} = \frac{6}{15}'
  - label: 'b) Skracanie'
    task: '\frac{18}{24}'
    idea: 'Skracamy na raty: $18$ i $24$ są parzyste, więc najpierw dzielimy obie liczby przez $2$, a potem szukamy kolejnego wspólnego dzielnika.'
    steps:
      - eq: '\frac{18}{24} = \frac{18 : 2}{24 : 2} = \frac{9}{12}'
        op: 'Dzielimy licznik i mianownik przez $3$'
        why: 'Liczby $9$ i $12$ wciąż mają wspólny dzielnik $3$, więc skracamy dalej.'
      - eq: '\frac{9}{12} = \frac{9 : 3}{12 : 3} = \frac{3}{4}'
        note: 'Skrót z rozdziału 1: zamiast skracać na raty, możesz od razu użyć $\text{NWD}(18, 24) = 6$, czyli $\frac{18 : 6}{24 : 6} = \frac{3}{4}$ w jednym ruchu!'
    final: '\frac{18}{24} = \frac{3}{4}'
```

Przetestuj rozszerzanie na pasku czekolady! Tym razem pasek ma **12** kostek, a Twoim zadaniem jest zaznaczyć dokładnie $\frac{2}{3}$ całego paska.

```fraction
title: Laboratorium – rozszerz 2/3 do mianownika 12
task: 'Pasek podzielono na 12 równych części. Ile części trzeba zamalować, aby uzyskać ułamek równy $\frac{2}{3}$?'
denominator: 12
shape: bar
lockDenominator: true
target:
  numerator: 2
  denominator: 3
```

```callout
kind: uwaga
title: Najczęstsza pułapka – NIE dodawaj i NIE odejmuj!
text: 'Do licznika i mianownika **nie wolno** dodawać ani odejmować tej samej liczby! Sprawdź na przykładzie połowy: $\frac{1}{2}$. Gdyby dodać $2$ do góry i do dołu, wyszłoby $\frac{1 + 2}{2 + 2} = \frac{3}{4}$. Ale trzy ćwiartki to wyraźnie więcej niż połowa! Wartość ułamka zachowuje tylko **mnożenie** i **dzielenie** licznika oraz mianownika przez tę samą liczbę.'
```

## Ułamek nieskracalny i pomoc cech podzielności

Kiedy wiadomo, że skracanie dobiegło końca? Wtedy, gdy jedynym wspólnym dzielnikiem licznika i mianownika jest $1$ – czyli gdy $\text{NWD}$ licznika i mianownika wynosi $1$. Taki ułamek nazywamy **ułamkiem nieskracalnym**.

Na przykład $\frac{3}{4}$, $\frac{5}{9}$ albo $\frac{14}{25}$ są nieskracalne. Zauważ, że w $\frac{14}{25}$ ani $14$, ani $25$ nie są liczbami pierwszymi, ale nie mają żadnego wspólnego dzielnika większego od $1$ ($14 = 2 \cdot 7$, a $25 = 5 \cdot 5$).

W szybkim skracaniu świetnie pomagają **cechy podzielności** z poprzedniego rozdziału:

| ułamek | na co patrzymy? | przez co skracamy? | wynik nieskracalny |
|---|---|---|---|
| $\frac{30}{50}$ | obie liczby kończą się zerem | przez $10$ | $\frac{3}{5}$ |
| $\frac{35}{45}$ | obie kończą się cyfrą $5$ | przez $5$ | $\frac{7}{9}$ |
| $\frac{27}{63}$ | suma cyfr dzieli się przez $9$ | przez $9$ | $\frac{3}{7}$ |
| $\frac{24}{36}$ | $\text{NWD}(24, 36) = 12$ | od razu przez $12$ | $\frac{2}{3}$ |

```callout
kind: wskazowka
title: Nie bój się skracać w kilku krokach
text: 'Jeśli nie widzisz od razu największego wspólnego dzielnika, spokojnie skracaj po kolei mniejszymi liczbami (np. przez $2$, potem przez $3$). Zawsze dojdziesz do tego samego ułamka nieskracalnego! Pamiętaj tylko, by na końcu upewnić się, czy nic więcej nie da się już podzielić.'
```

## Połącz w pary

```match
title: Połącz każdy ułamek z jego postacią nieskracalną
pairs:
  - { left: '$\frac{15}{20}$', right: '$\frac{3}{4}$' }
  - { left: '$\frac{14}{21}$', right: '$\frac{2}{3}$' }
  - { left: '$\frac{18}{45}$', right: '$\frac{2}{5}$' }
  - { left: '$\frac{24}{42}$', right: '$\frac{4}{7}$' }
  - { left: '$\frac{27}{72}$', right: '$\frac{3}{8}$' }
```

## Sprawdź się

```quiz
title: Skracanie i rozszerzanie ułamków
questions:
  - question: 'Który z poniższych ułamków jest równy ułamkowi $\frac{3}{5}$?'
    options:
      - text: '$\frac{12}{20}$'
        correct: true
      - text: '$\frac{6}{8}$'
        feedback: 'Tu dodano $3$ do licznika i mianownika, a nie pomnożono!'
      - text: '$\frac{9}{10}$'
        feedback: 'Licznik pomnożono przez $3$, ale mianownik tylko przez $2$.'
      - text: '$\frac{15}{20}$'
        feedback: '$\frac{15}{20}$ po skróceniu przez $5$ daje $\frac{3}{4}$, a nie $\frac{3}{5}$.'
    explanation: 'Rozszerzając $\frac{3}{5}$ przez $4$, dostajemy $\frac{3 \cdot 4}{5 \cdot 4} = \frac{12}{20}$.'
  - question: 'Jaką postać nieskracalną ma ułamek $\frac{36}{48}$?'
    options:
      - text: '$\frac{3}{4}$'
        correct: true
      - text: '$\frac{6}{8}$'
        feedback: 'Ten ułamek da się jeszcze skrócić przez $2$!'
      - text: '$\frac{9}{12}$'
        feedback: 'Liczby $9$ i $12$ dzielą się jeszcze przez $3$.'
      - text: '$\frac{2}{3}$'
        feedback: 'Sprawdź: $\frac{2}{3} = \frac{32}{48}$, a nie $\frac{36}{48}$.'
    explanation: |
      Największy wspólny dzielnik liczb $36$ i $48$ to:

      $$
      \text{NWD}(36, 48) = 12
      $$

      Dzielimy licznik i mianownik przez $12$:

      $$
      \frac{36 : 12}{48 : 12} = \frac{3}{4}
      $$
  - question: 'Rozszerz ułamek $\frac{5}{6}$ tak, aby jego mianownik wynosił $42$. Jaki otrzymasz ułamek?'
    options:
      - text: '$\frac{35}{42}$'
        correct: true
      - text: '$\frac{30}{42}$'
        feedback: '$42 : 6 = 7$, więc licznik $5$ mnożymy przez $7$, a nie przez $6$.'
      - text: '$\frac{41}{42}$'
        feedback: 'Nie dodajemy $36$ do licznika i mianownika – mnożymy obie liczby przez $7$.'
      - text: '$\frac{25}{42}$'
    explanation: |
      Sprawdzamy, ile razy wzrósł mianownik:

      $$
      42 : 6 = 7
      $$

      Mnożymy licznik i mianownik przez $7$:

      $$
      \frac{5 \cdot 7}{6 \cdot 7} = \frac{35}{42}
      $$
  - question: 'Który z poniższych ułamków jest już nieskracalny?'
    options:
      - text: '$\frac{14}{25}$'
        correct: true
      - text: '$\frac{15}{21}$'
        feedback: 'Obie liczby dzielą się przez $3$: $\frac{15}{21} = \frac{5}{7}$.'
      - text: '$\frac{14}{28}$'
        feedback: 'To przecież dokładnie $\frac{1}{2}$!'
      - text: '$\frac{27}{36}$'
        feedback: 'Obie liczby dzielą się przez $9$: $\frac{27}{36} = \frac{3}{4}$.'
    explanation: 'Dzielniki $14$ to $1, 2, 7, 14$, a dzielniki $25$ to $1, 5, 25$. Jedyny wspólny dzielnik to $1$.'
  - question: 'Staś chciał skrócić ułamek $\frac{8}{12}$. Odjął $4$ od licznika i $4$ od mianownika, otrzymując $\frac{4}{8}$. Czy postąpił poprawnie?'
    options:
      - text: 'Nie – przy skracaniu dzielimy licznik i mianownik, więc $\frac{8}{12} = \frac{2}{3}$, a nie $\frac{4}{8}$.'
        correct: true
      - text: 'Tak – skoro odjął tę samą liczbę od góry i od dołu, wartość ułamka się nie zmieniła.'
        feedback: 'Porównaj oba ułamki: $\frac{8}{12} = \frac{2}{3}$ (więcej niż połowa), a $\frac{4}{8} = \frac{1}{2}$ (równo połowa)!'
      - text: 'Tak, ale powinien jeszcze skrócić $\frac{4}{8}$ do $\frac{1}{2}$.'
        feedback: '$\frac{8}{12}$ nie jest równe $\frac{1}{2}$, ponieważ połowa z $12$ to $6$, a nie $8$.'
      - text: 'Nie – powinien dodać $4$ zamiast odejmować.'
```

```reveal
title: Zadanie 1 – skróć do postaci nieskracalnej
prompt: |-
  Doprowadź każdy ułamek do postaci nieskracalnej:
  a) $\frac{16}{24}$
  b) $\frac{30}{45}$
  c) $\frac{42}{56}$
  d) $\frac{45}{75}$
hint: 'Wykorzystaj cechy podzielności przez $2, 3, 5$ albo poszukaj $\text{NWD}$ licznika i mianownika.'
parts:
  - label: 'a)'
    task: '\frac{16}{24}'
    idea: 'Największy wspólny dzielnik $16$ i $24$ to $8$, więc skracamy przez $8$ w jednym ruchu.'
    steps:
      - eq: '\frac{16}{24} = \frac{16 : 8}{24 : 8} = \frac{2}{3}'
    final: '\frac{16}{24} = \frac{2}{3}'
  - label: 'b)'
    task: '\frac{30}{45}'
    idea: 'Obie liczby dzielą się przez $5$ i przez $3$, czyli razem przez $15$ – to ich $\text{NWD}$.'
    steps:
      - eq: '\frac{30}{45} = \frac{30 : 15}{45 : 15} = \frac{2}{3}'
    final: '\frac{30}{45} = \frac{2}{3}'
  - label: 'c)'
    task: '\frac{42}{56}'
    idea: 'Z tabliczki mnożenia widać, że $42 = 6 \cdot 7$ i $56 = 8 \cdot 7$, więc skracamy najpierw przez $7$.'
    steps:
      - eq: '\frac{42}{56} = \frac{42 : 7}{56 : 7} = \frac{6}{8}'
        op: 'Skracamy jeszcze przez $2$'
        why: 'Liczby $6$ i $8$ są parzyste, więc ułamek $\frac{6}{8}$ da się jeszcze skrócić. Kończymy dopiero wtedy, gdy licznik i mianownik nie mają wspólnego dzielnika większego od $1$.'
      - eq: '\frac{6}{8} = \frac{6 : 2}{8 : 2} = \frac{3}{4}'
        note: 'Można też od razu podzielić przez $\text{NWD}(42, 56) = 14$.'
    final: '\frac{42}{56} = \frac{3}{4}'
  - label: 'd)'
    task: '\frac{45}{75}'
    idea: 'Obie liczby kończą się piątką, więc na pewno dzielą się przez $5$ – od tego zaczynamy.'
    steps:
      - eq: '\frac{45}{75} = \frac{45 : 5}{75 : 5} = \frac{9}{15}'
        op: 'Skracamy jeszcze przez $3$'
      - eq: '\frac{9}{15} = \frac{9 : 3}{15 : 3} = \frac{3}{5}'
        note: 'Można też od razu podzielić przez $\text{NWD}(45, 75) = 15$.'
    final: '\frac{45}{75} = \frac{3}{5}'
```

```reveal
title: Zadanie 2 – znajdź brakującą liczbę
prompt: |-
  Jaką liczbę trzeba wpisać zamiast znaku zapytania, aby równość była prawdziwa?
  a) $\frac{3}{7} = \frac{?}{28}$
  b) $\frac{24}{30} = \frac{4}{?}$
  c) $\frac{?}{9} = \frac{25}{45}$
  d) $\frac{18}{?} = \frac{3}{7}$
hint: 'Sprawdź, przez ile pomnożono lub podzielono tę część ułamka (licznik albo mianownik), którą znasz po obu stronach znaku równości.'
parts:
  - label: 'a)'
    task: '\frac{3}{7} = \frac{?}{28}'
    idea: 'Porównaj mianowniki: z $7$ zrobiło się $28$. Sprawdzamy, ile razy, i licznik mnożymy przez tę samą liczbę.'
    steps:
      - eq: '28 : 7 = 4'
        op: 'Mnożymy licznik i mianownik przez $4$'
        why: 'Wartość ułamka zostaje taka sama tylko wtedy, gdy licznik i mianownik mnożymy przez tę samą liczbę.'
      - eq: '\frac{3 \cdot 4}{7 \cdot 4} = \frac{12}{28}'
    final: '\frac{3}{7} = \frac{12}{28}'
  - label: 'b)'
    task: '\frac{24}{30} = \frac{4}{?}'
    idea: 'Porównaj liczniki: z $24$ zrobiło się $4$. Sprawdzamy, przez ile podzielono licznik, i mianownik dzielimy przez tę samą liczbę.'
    steps:
      - eq: '24 : 4 = 6'
        op: 'Dzielimy licznik i mianownik przez $6$'
      - eq: '\frac{24 : 6}{30 : 6} = \frac{4}{5}'
    final: '\frac{24}{30} = \frac{4}{5}'
  - label: 'c)'
    task: '\frac{?}{9} = \frac{25}{45}'
    idea: 'Porównaj mianowniki: od $45$ do $9$ dochodzimy dzieleniem. Licznik $25$ dzielimy przez tę samą liczbę.'
    steps:
      - eq: '45 : 9 = 5'
        op: 'Dzielimy licznik i mianownik przez $5$'
      - eq: '\frac{25 : 5}{45 : 5} = \frac{5}{9}'
    final: '\frac{5}{9} = \frac{25}{45}'
  - label: 'd)'
    task: '\frac{18}{?} = \frac{3}{7}'
    idea: 'Porównaj liczniki: z $3$ zrobiło się $18$. Mianownik $7$ mnożymy przez tę samą liczbę.'
    steps:
      - eq: '18 : 3 = 6'
        op: 'Mnożymy licznik i mianownik przez $6$'
      - eq: '\frac{3 \cdot 6}{7 \cdot 6} = \frac{18}{42}'
    final: '\frac{18}{42} = \frac{3}{7}'
```

```reveal
title: Zadanie 3 – tarta owocowa Niny
prompt: 'Nina upiekła tartę owocową i pokroiła ją na $24$ równe kawałki. Na spotkaniu z przyjaciółmi zjedzono $18$ kawałków. Jaką część tarty zjedzono, a jaka część została? Zapisz oba ułamki w postaci nieskracalnej.'
hint: 'Zapisz najpierw ułamki o mianowniku $24$, a następnie podziel ich liczniki i mianowniki przez $\text{NWD}$.'
parts:
  - label: 'a) Jaką część tarty zjedzono?'
    task: '\frac{18}{24}'
    idea: 'Zjedzono $18$ z $24$ kawałków. $\text{NWD}(18, 24) = 6$, więc dzielimy licznik i mianownik przez $6$ i od razu dostajemy postać nieskracalną.'
    steps:
      - eq: '\frac{18}{24} = \frac{18 : 6}{24 : 6} = \frac{3}{4}'
    final: '\frac{18}{24} = \frac{3}{4}'
  - label: 'b) Jaka część tarty została?'
    idea: 'Policz, ile kawałków zostało, zapisz to jako ułamek całej tarty i skróć.'
    steps:
      - eq: '24 - 18 = 6'
        op: 'Zostało $6$ z $24$ kawałków – skracamy przez $\text{NWD}(6, 24) = 6$'
      - eq: '\frac{6}{24} = \frac{6 : 6}{24 : 6} = \frac{1}{4}'
    final: '\frac{6}{24} = \frac{1}{4}'
result: 'Zjedzono $\frac{3}{4}$ tarty, a została $\frac{1}{4}$ tarty.'
```

## Podsumowanie

- **Rozszerzanie** (mnożenie licznika i mianownika przez tę samą liczbę $\neq 0$) i **skracanie** (dzielenie przez wspólny dzielnik $> 1$) nie zmieniają wartości ułamka.
- Do licznika i mianownika **nie wolno** dodawać ani odejmować tej samej liczby – to zmienia wartość ułamka!
- **Ułamek nieskracalny** ma licznik i mianownik, których jedynym wspólnym dzielnikiem jest $1$ ($\text{NWD} = 1$).
- Podzielenie licznika i mianownika od razu przez ich **NWD** daje postać nieskracalną w jednym kroku.
