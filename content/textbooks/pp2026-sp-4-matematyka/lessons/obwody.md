---
title: Obwód wielokąta
requirements: ["kl4-6.4.15"]
minutes: 45
status: szkic
goals:
  - obliczysz obwód dowolnego wielokąta jako sumę długości jego boków,
  - policzysz sprytnie obwód prostokąta i kwadratu oraz wyznaczysz brakujący bok, znając obwód,
  - ujednolicisz różne jednostki długości przed obliczeniem obwodu.
keywords: [obwód, wielokąt, obwód prostokąta, obwód kwadratu, zamiana jednostek, bok]
---

## Spacer wzdłuż płotu

Kacper pomaga dziadkowi ogrodzić warzywnik siatką. Działka ma kształt czworokąta, ale żaden z boków nie jest taki sam: kolejno 5 m, 4 m, 6 m i 3 m. Ile metrów siatki trzeba kupić?

```scene
model: matematyka/plot-i-trawnik
title: Spacer dookoła figury
caption: Włącz „Obejdź dookoła” – każdy przebyty bok dopisuje się do sumy. Przełączaj figury i sposoby liczenia.
height: 440
params: { tryb: obwod }
controls:
  - { id: obejdz, label: Obejdź dookoła, type: toggle }
  - id: figura
    label: Figura
    type: choice
    options: [{ value: czworokat, label: warzywnik }, { value: prostokat, label: boisko }, { value: kwadrat, label: chustka }]
  - id: sposob
    label: Boisko liczone
    type: choice
    options: [{ value: kolejno, label: bok po boku }, { value: parami, label: parami }, { value: polowa, label: pół drogi · 2 }]
steps:
  - title: Warzywnik dziadka
    text: 'Cztery różne boki: $5\text{ m}$, $4\text{ m}$, $6\text{ m}$ i $3\text{ m}$. Ile siatki trzeba na płot?'
    state: { figura: czworokat, obejdz: false, sposob: kolejno }
  - title: Idziemy dookoła
    text: 'Obchodzimy płot. Każdy przebyty bok dopisuje się do sumy: $5 + 4 + 6 + 3 = 18\text{ m}$.'
    state: { figura: czworokat, obejdz: true, sposob: kolejno }
  - title: Boisko bok po boku
    text: 'Boisko $18\text{ m} \times 10\text{ m}$. Idziemy dookoła: $18 + 10 + 18 + 10 = 56\text{ m}$.'
    state: { figura: prostokat, obejdz: true, sposob: kolejno }
  - title: Parami
    text: 'Dwa dłuższe boki (linia ciągła) i dwa krótsze (przerywana): $2 \cdot 18 + 2 \cdot 10 = 56\text{ m}$.'
    state: { figura: prostokat, obejdz: false, sposob: parami }
  - title: Pół drogi razy dwa
    text: 'Jasna jest połowa spaceru: $18 + 10 = 28\text{ m}$. Druga połowa jest taka sama: $2 \cdot 28 = 56\text{ m}$.'
    state: { figura: prostokat, obejdz: false, sposob: polowa }
  - title: Kwadrat
    text: 'Chustka o boku $25\text{ cm}$ ma cztery równe boki: $4 \cdot 25 = 100\text{ cm}$.'
    state: { figura: kwadrat, obejdz: false, sposob: kolejno }
parts:
  - id: plot
    name: Brzeg figury
    text: 'Wszystkie boki razem tworzą brzeg. Jego długość to **obwód**.'
  - id: spacer
    name: Spacerowicz
    text: 'Startuje w jednym wierzchołku i idzie wzdłuż brzegu, aż wróci do startu.'
  - id: suma
    name: Suma boków
    text: 'Obwód = suma długości wszystkich boków.'
```

Wystarczy przejść w myślach **dookoła całego ogródka**, dotykając każdego odcinka płotu, i dodać ich długości:

$$
5\text{ m} + 4\text{ m} + 6\text{ m} + 3\text{ m} = 18\text{ m}
$$

Ta łączna długość drogi dookoła figury to właśnie **obwód**. Słowo „obwód” brzmi podobnie do „obchodzić” albo „obwodzić palcem” – i dokładnie o to chodzi!

```callout
kind: definicja
title: Obwód wielokąta
text: '**Obwód wielokąta** to suma długości wszystkich jego boków. Oznaczamy go zwykle skrótem $\text{Obw}$ albo literą $L$.'
```

Zauważ, że ta zasada działa dla **każdego** wielokąta – trójkąta, czworokąta, pięciokąta czy dziwacznej gwiazdy. Zawsze dodajesz długości wszystkich odcinków tworzących zewnętrzny brzeg figury.

## Sprytne liczenie obwodu prostokąta i kwadratu

Gdy figura ma równe boki, nie musisz powtarzać w kółko tego samego dodawania. Zobacz, na ile sposobów możesz policzyć obwód prostokątnego boiska szkolnego o wymiarach 18 m na 10 m.

```steps
title: Trzy sposoby na obwód prostokąta (18 m na 10 m)
steps:
  - icon: '🚶'
    text: '**Sposób 1 – bok po boku**: idziemy dookoła boiska i dodajemy wszystkie cztery boki: $18 + 10 + 18 + 10 = 56\text{ m}$.'
  - icon: '✌️'
    text: '**Sposób 2 – parami**: dwa dłuższe boki ($2 \cdot 18 = 36\text{ m}$) i dwa krótsze boki ($2 \cdot 10 = 20\text{ m}$), razem $36 + 20 = 56\text{ m}$.'
  - icon: '⚡'
    text: '**Sposób 3 – pół drogi razy dwa**: najpierw jeden dłuższy i jeden krótszy bok ($18 + 10 = 28\text{ m}$, czyli połowa spaceru), a potem mnożymy przez $2$: $2 \cdot 28 = 56\text{ m}$.'
  - title: Wniosek
    text: 'Wszystkie trzy sposoby dają ten sam wynik **56 m**! Wybieraj ten, w którym najłatwiej liczy się w pamięci.'
```

A w **kwadracie** jest jeszcze prościej! Wszystkie cztery boki mają jednakową długość $a$, więc zamiast dodawać $a + a + a + a$, zapisujemy krócej:

$$
\text{Obw} = 4 \cdot a
$$

Na przykład kwadratowa chustka o boku 25 cm ma obwód $4 \cdot 25\text{ cm} = 100\text{ cm}$ (czyli dokładnie $1\text{ m}$).

```callout
kind: zapamietaj
title: Obwód prostokąta i kwadratu
text: 'Prostokąt o bokach $a$ i $b$: $\text{Obw} = 2 \cdot a + 2 \cdot b$ albo krócej $\text{Obw} = 2 \cdot (a + b)$. Kwadrat o boku $a$: $\text{Obw} = 4 \cdot a$.'
```

## Pułapka numer jeden: różne jednostki!

Oto zadanie, na którym bardzo łatwo się potknąć: *oblicz obwód prostokąta o bokach 2 dm i 5 cm*.

Gdyby ktoś od razu napisał $2 + 5 + 2 + 5 = 14$, to od razu pojawia się pytanie: **14 czego?** Decymetrów? Centymetrów? Nie wolno dodawać różnych jednostek, tak samo jak nie wolno dodać 2 złotówek do 5 groszy i powiedzieć, że mamy 7!

```callout
kind: uwaga
title: Najpierw jednakowe jednostki!
text: 'Zanim zaczniesz dodawać długości boków, zawsze zamień je na **tę samą jednostkę** (zwykle na mniejszą, żeby liczyć na wygodnych liczbach naturalnych).'
```

| Zamiana jednostek | Zależność | Przykład |
| :--- | :--- | :--- |
| centymetry na milimetry | $1\text{ cm} = 10\text{ mm}$ | $4\text{ cm } 3\text{ mm} = 43\text{ mm}$ |
| decymetry na centymetry | $1\text{ dm} = 10\text{ cm}$ | $2\text{ dm} = 20\text{ cm}$ |
| metry na centymetry | $1\text{ m} = 100\text{ cm}$ | $1\text{ m } 25\text{ cm} = 125\text{ cm}$ |
| metry na decymetry | $1\text{ m} = 10\text{ dm}$ | $3\text{ m} = 30\text{ dm}$ |
| kilometry na metry | $1\text{ km} = 1000\text{ m}$ | $2\text{ km} = 2000\text{ m}$ |

Wróćmy teraz do naszego prostokąta o bokach 2 dm i 5 cm:

```derivation
title: 'Przykład – Obwód prostokąta z różnymi jednostkami (2 dm i 5 cm)'
intro: 'Zanim dodamy długości boków, sprowadzamy oba wymiary do centymetrów.'
steps:
  - label: 'Krok 1 – Zamiana decymetrów na centymetry'
    eq: '2\text{ dm} = 20\text{ cm}'
    op: 'Obliczamy połowę obwodu (sumę dwóch sąsiednich boków)'
    why: 'Oba boki mamy już w centymetrach, więc możemy je bezpiecznie dodać.'
  - label: 'Krok 2 – Suma dwóch sąsiednich boków'
    eq: '20\text{ cm} + 5\text{ cm} = 25\text{ cm}'
    op: 'Mnożymy wynik przez $2$, aby uzyskać cały obwód'
    why: 'Prostokąt ma dwie takie same pary boków – pół drogi razy $2$ daje pełne obejście.'
  - label: 'Krok 3 – Cały obwód prostokąta'
    eq: '2 \cdot 25\text{ cm} = 50\text{ cm}'
result: 'Obwód prostokąta wynosi **$50\text{ cm}$** (czyli **$5\text{ dm}$**). Teraz wynik ma pełny sens!'
```

## W drugą stronę: znamy obwód, szukamy boku

Często w zadaniach wiemy, ile siatki albo tasiemki zużyto na cały obwód, i chcemy odkryć długość jednego boku.

- **Kwadrat o obwodzie 36 cm**: cztery jednakowe boki dają razem 36 cm, więc dzielimy obwód przez 4. Jeden bok ma $36\text{ cm} : 4 = 9\text{ cm}$.
- **Prostokąt o obwodzie 26 cm i jednym boku długości 8 cm**: tutaj znakomicie działa sztuczka z **połową obwodu**!

```steps
title: Jak znaleźć drugi bok prostokąta? (Obw = 26 cm, bok a = 8 cm)
steps:
  - icon: '✂️'
    text: 'Podziel cały obwód na pół: $26\text{ cm} : 2 = 13\text{ cm}$. Tyle wynosi suma jednego dłuższego i jednego krótszego boku (pół drogi dookoła prostokąta).'
  - icon: '➖'
    text: 'Odejmij od tej połowy znany bok: $13\text{ cm} - 8\text{ cm} = 5\text{ cm}$.'
  - icon: '✅'
    text: 'Sprawdź wynik: $8\text{ cm} + 5\text{ cm} = 13\text{ cm}$, a dwa razy tyle to $2 \cdot 13\text{ cm} = 26\text{ cm}$. Zgadza się co do centymetra!'
```

Możesz też najpierw odjąć od całego obwodu oba znane boki ($26 - 8 - 8 = 10\text{ cm}$), a potem podzielić wynik przez 2 ($10 : 2 = 5\text{ cm}$). Obie drogi prowadzą do tego samego wyniku!

## Uwaga na sklejone figury

Lena ułożyła obok siebie dwa jednakowe kwadratowe kafelki o boku 4 cm, stykając je jedną krawędzią. Powstał prostokąt. Jaki jest jego obwód?

```scene
model: matematyka/plot-i-trawnik
title: Dwa kafelki sklejone bokiem
caption: Sklej kafelki i obejdź nową figurę dookoła. Wspólne boki chowają się w środku.
height: 400
params: { tryb: obwod, figura: kafelki }
controls:
  - { id: sklej, label: Sklej kafelki, type: toggle }
  - { id: obejdz, label: Obejdź dookoła, type: toggle }
steps:
  - title: Dwa osobne kafelki
    text: 'Każdy kafelek $4 \times 4\text{ cm}$ ma obwód $16\text{ cm}$. Razem $16 + 16 = 32\text{ cm}$.'
    state: { sklej: false, obejdz: false }
  - title: Sklejamy
    text: 'Przysuwamy kafelki, aż stykają się bokiem. Dwa stykające się boki są teraz **w środku** (linia przerywana).'
    focus: schowane
    state: { sklej: true, obejdz: false }
  - title: Obchodzimy nową figurę
    text: 'Idziemy dookoła prostokąta: $8 + 4 + 8 + 4 = 24\text{ cm}$ – o $8\text{ cm}$ mniej niż $32\text{ cm}$.'
    state: { sklej: true, obejdz: true }
parts:
  - id: plot
    name: Brzeg
    text: 'Zewnętrzna droga dookoła figury – tylko ona liczy się do obwodu.'
  - id: schowane
    name: Schowane boki
    text: 'Dwa boki po $4\text{ cm}$, które się zetknęły. Leżą w środku, więc nie należą do obwodu.'
  - id: suma
    name: Rachunek
    text: 'Obwód sklejonej figury: $2 \cdot (8 + 4) = 24\text{ cm}$.'
```

Obwód jednego kafelka to $4 \cdot 4 = 16\text{ cm}$. Bardzo kusi, żeby dodać $16 + 16 = 32\text{ cm}$ – ale to byłby **błąd**! Kiedy dwa kafelki stykają się bokiem, te dwie przylegające krawędzie chowają się **w środku** nowej figury i nie są już częścią zewnętrznego płotu.

Policzmy krok po kroku wymiary i obwód otrzymanego prostokąta:

```derivation
title: 'Przykład – Obwód dwóch sklejonych kafelków o boku 4 cm'
intro: 'Najpierw ustalamy długość i szerokość nowego prostokąta, a dopiero potem liczymy jego obwód.'
steps:
  - label: 'Krok 1 – Dłuższy bok nowego prostokąta'
    text: 'Dwa boki kwadratów ułożyły się w jednej linii:'
    eq: '4\text{ cm} + 4\text{ cm} = 8\text{ cm}'
    note: 'Krótszy bok nadal wynosi $4\text{ cm}$.'
    op: 'Obliczamy połowę obwodu nowego prostokąta'
    why: 'Dodajemy jeden dłuższy i jeden krótszy bok.'
  - label: 'Krok 2 – Suma dwóch sąsiednich boków'
    eq: '8\text{ cm} + 4\text{ cm} = 12\text{ cm}'
    op: 'Mnożymy wynik przez $2$'
    why: 'Dwie jednakowe połowy drogi dają cały obwód prostokąta.'
  - label: 'Krok 3 – Obwód prostokąta'
    eq: '2 \cdot 12\text{ cm} = 24\text{ cm}'
result: 'Obwód sklejonej figury to **$24\text{ cm}$** – dokładnie o dwa schowane boki ($2 \cdot 4\text{ cm} = 8\text{ cm}$) mniej niż suma obwodów osobnych kafelków!'
```

## Twoja kolej

Ułóż podane figury od najmniejszego do największego obwodu. Uwaga – najpierw sprowadź wszystkie długości do centymetrów!

```order
title: Od najmniejszego do największego obwodu
task: Ułóż wielokąty rosnąco według ich obwodów.
items:
  - 'Trójkąt o bokach 6 cm, 7 cm i 9 cm'
  - 'Kwadrat o boku 60 mm'
  - 'Prostokąt o bokach 1 dm i 4 cm'
  - 'Kwadrat o boku 8 cm'
  - 'Prostokąt o bokach 12 cm i 6 cm'
```

```reveal
title: Zadanie 1 – ogródek z furtką
prompt: Działka ma kształt prostokąta o wymiarach 15 m na 9 m. Dziadek chce ją ogrodzić siatką, ale zostawia przerwę szerokości 2 m na furtkę. Ile metrów siatki musi kupić?
hint: Policz najpierw cały obwód prostokąta, a potem odejmij szerokość furtki – tam siatki nie zakładamy.
steps:
  - label: 'Krok 1 – Połowa obwodu działki'
    eq: '15\text{ m} + 9\text{ m} = 24\text{ m}'
    op: 'Mnożymy wynik przez $2$, aby dostać cały obwód'
    why: 'Prostokąt ma po dwa boki każdej długości.'
  - label: 'Krok 2 – Cały obwód działki'
    eq: '2 \cdot 24\text{ m} = 48\text{ m}'
    op: 'Odejmujemy szerokość furtki ($2\text{ m}$)'
    why: 'W miejscu furtki nie montujemy siatki ogrodzeniowej.'
  - label: 'Krok 3 – Potrzebna długość siatki'
    eq: '48\text{ m} - 2\text{ m} = 46\text{ m}'
result: 'Dziadek musi kupić **$46\text{ m}$** siatki.'
```

```reveal
title: Zadanie 2 – trzy kafelki w rzędzie
prompt: Filip ułożył w jednym rzędzie trzy jednakowe kwadraty o boku 5 cm, tak aby stykały się bokami. Jaki jest obwód otrzymanego długiego prostokąta?
hint: Jakie wymiary ma nowy prostokąt? Policz jego długość i szerokość!
steps:
  - label: 'Krok 1 – Długość dłuższego boku prostokąta'
    text: 'Dłuższy bok składa się z trzech boków kwadratu ułożonych obok siebie:'
    eq: '3 \cdot 5\text{ cm} = 15\text{ cm}'
    note: 'Krótszy bok pozostaje taki sam jak bok kwadratu: $5\text{ cm}$.'
    op: 'Dodajemy dłuższy i krótszy bok (połowa obwodu)'
    why: 'Pół drogi dookoła prostokąta to suma dwóch sąsiednich boków.'
  - label: 'Krok 2 – Połowa obwodu'
    eq: '15\text{ cm} + 5\text{ cm} = 20\text{ cm}'
    op: 'Mnożymy przez $2$, żeby obejść całą figurę'
    why: 'Druga połowa spaceru ma dokładnie taką samą długość.'
  - label: 'Krok 3 – Cały obwód prostokąta'
    eq: '2 \cdot 20\text{ cm} = 40\text{ cm}'
result: 'Obwód otrzymanego prostokąta wynosi **$40\text{ cm}$**.'
```

```reveal
title: Zadanie 3 – brakujący bok trójkąta
prompt: Obwód trójkąta wynosi 2 dm. Jeden z boków ma 7 cm, a drugi 55 mm. Jaką długość ma trzeci bok tego trójkąta?
hint: Zamień wszystkie trzy długości na milimetry, zanim zaczniesz odejmować.
steps:
  - label: 'Krok 1 – Zamiana długości na milimetry'
    eq: '2\text{ dm} = 200\text{ mm} \qquad \text{oraz} \qquad 7\text{ cm} = 70\text{ mm}'
    note: 'Drugi bok ($55\text{ mm}$) jest już podany w milimetrach.'
    op: 'Dodajemy długości dwóch znanych boków'
    why: 'Wszystkie wymiary są w milimetrach – obliczamy, ile łącznie mają dwa znane boki.'
  - label: 'Krok 2 – Suma dwóch znanych boków'
    eq: '70\text{ mm} + 55\text{ mm} = 125\text{ mm}'
    op: 'Odejmujemy tę sumę od całego obwodu ($200\text{ mm}$)'
    why: 'Brakujący trzeci bok to to, czego brakuje dwóm znanym bokom do całego obwodu.'
  - label: 'Krok 3 – Długość trzeciego boku'
    eq: '200\text{ mm} - 125\text{ mm} = 75\text{ mm}'
    op: 'Możemy zapisać wynik również w centymetrach i milimetrach'
    why: 'Ponieważ $10\text{ mm} = 1\text{ cm}$, w $75\text{ mm}$ mieści się $7\text{ cm}$ i zostaje $5\text{ mm}$.'
  - label: 'Krok 4 – Zapis w centymetrach i milimetrach'
    eq: '75\text{ mm} = 7\text{ cm } 5\text{ mm}'
result: 'Trzeci bok trójkąta ma długość **$75\text{ mm}$**, czyli **$7\text{ cm } 5\text{ mm}$**.'
```

## Sprawdź się

```quiz
title: Obwód wielokąta
questions:
  - question: Jaki jest obwód pięciokąta, którego każdy bok ma długość 7 cm?
    options:
      - text: '35 cm'
        correct: true
      - text: '28 cm'
        feedback: Pięciokąt ma 5 boków, a 28 cm to obwód czworokąta.
      - text: '12 cm'
        feedback: Nie dodajemy liczby boków do długości boku, tylko mnożymy 5 przez 7 cm.
      - text: '49 cm'
    explanation: 'Pięciokąt ma 5 jednakowych boków, więc jego obwód wynosi $5 \cdot 7\text{ cm} = 35\text{ cm}$.'
  - question: Jaki jest obwód prostokąta o bokach 1 dm i 4 cm?
    options:
      - text: '28 cm'
        correct: true
      - text: '10 cm'
        feedback: Nie można dodać 1 dm i 4 cm bez zamiany jednostek! $1\text{ dm} = 10\text{ cm}$.
      - text: '14 cm'
        feedback: To tylko połowa obwodu (jeden dłuższy i jeden krótszy bok).
      - text: '40 cm'
    explanation: |
      Najpierw sprowadzamy obie długości do centymetrów:

      $$
      1\text{ dm} = 10\text{ cm}
      $$

      Teraz obliczamy obwód prostokąta o bokach $10\text{ cm}$ i $4\text{ cm}$:

      $$
      10\text{ cm} + 4\text{ cm} = 14\text{ cm}
      $$

      $$
      2 \cdot 14\text{ cm} = 28\text{ cm}
      $$
  - question: Obwód kwadratu jest równy 48 cm. Ile wynosi długość jednego boku tego kwadratu?
    options:
      - text: '12 cm'
        correct: true
      - text: '24 cm'
        feedback: Dzielimy przez 4 równe boki, nie przez 2.
      - text: '16 cm'
      - text: '192 cm'
        feedback: Żeby wyznaczyć bok z obwodu, dzielimy przez 4, a nie mnożymy.
  - question: Prostokąt ma obwód 30 cm, a jeden z jego boków ma 9 cm. Jaką długość ma sąsiedni bok?
    options:
      - text: '6 cm'
        correct: true
      - text: '21 cm'
        feedback: Od 30 cm nie odejmujemy jednego boku, bo 30 cm to suma wszystkich czterech boków!
      - text: '12 cm'
        feedback: To suma dwóch krótszych boków. Podziel jeszcze wynik na 2.
      - text: '15 cm'
    explanation: |
      Najpierw dzielimy obwód na pół, żeby otrzymać sumę dwóch sąsiednich boków:

      $$
      30\text{ cm} : 2 = 15\text{ cm}
      $$

      Teraz odejmujemy znany bok ($9\text{ cm}$):

      $$
      15\text{ cm} - 9\text{ cm} = 6\text{ cm}
      $$
  - question: Z dwóch kwadratów o boku 6 cm ułożono obok siebie jeden prostokąt. Jaki jest obwód tego prostokąta?
    options:
      - text: '36 cm'
        correct: true
      - text: '48 cm'
        feedback: Dwa stykające się boki schowały się wewnątrz prostokąta – nie należą już do jego obwodu.
      - text: '24 cm'
        feedback: To obwód tylko jednego kwadratu.
      - text: '18 cm'
    explanation: |
      Nowy prostokąt ma dłuższy bok $6\text{ cm} + 6\text{ cm} = 12\text{ cm}$ i krótszy bok $6\text{ cm}$. Liczymy jego obwód:

      $$
      12\text{ cm} + 6\text{ cm} = 18\text{ cm}
      $$

      $$
      2 \cdot 18\text{ cm} = 36\text{ cm}
      $$
```

## Podsumowanie

- **Obwód wielokąta** to suma długości wszystkich jego boków – dokładnie długość drogi dookoła brzegu figury.
- Obwód prostokąta o bokach $a$ i $b$ policzysz na trzy równoważne sposoby: $a + b + a + b$, $2 \cdot a + 2 \cdot b$ albo $2 \cdot (a + b)$. Obwód kwadratu o boku $a$ wynosi $4 \cdot a$.
- Przed liczeniem obwodu zawsze **zamień wszystkie długości na tę samą jednostkę**.
- Gdy znasz obwód prostokąta i jeden bok, podziel obwód przez 2 (dostaniesz sumę dwóch sąsiednich boków) i odejmij znany bok.
- Kiedy łączysz figury bokami, krawędzie schowane w środku nie wchodzą w skład obwodu nowej figury.
