---
title: 'Zadania odwrotne: znasz pole, szukasz boku lub wysokości'
requirements: ["kl4-6.4.14", "kl4-6.3.3", "kl4-6.3.5"]
minutes: 45
status: szkic
goals:
  - 'wyznaczysz brakujący bok lub wysokość równoległoboku i trójkąta, gdy podane jest ich pole,'
  - 'obliczysz drugą przekątną rombu lub brakującą podstawę i wysokość trapezu, układając proste równanie,'
  - 'sprawdzisz spójność jednostek przed podstawieniem liczb do wzoru,'
  - 'zweryfikujesz swój wynik, wstawiając go z powrotem do wzoru na pole.'
keywords: [zadanie odwrotne, wzór na pole, równanie, wysokość, przekątna rombu, podstawa trapezu]
---

## Znasz powierzchnię, ale brakuje jednego wymiaru

Wyobraź sobie, że kupujesz paczki paneli podłogowych, które wystarczą dokładnie na $24\ \text{m}^2$ pokoju. Wiesz, że jedna ściana pokoju ma $6\ \text{m}$. Jak długą ścianę musi mieć pokój w drugą stronę? Nawet bez kartki wiesz od razu: $24 : 6 = 4\ \text{m}$.

A teraz trudniejsza zagadka: szyjesz żagiel przeciwsłoneczny w kształcie trójkąta o powierzchni $15\ \text{m}^2$. Jego dolna krawędź (podstawa) ma $6\ \text{m}$. Jak wysoko musi sięgać górny róg żagla? Albo wiesz, że ogródek w kształcie trapezu zajmuje $36\ \text{m}^2$, ma wysokość $4\ \text{m}$ i jedną podstawę $10\ \text{m}$ – jak długa jest druga podstawa?

To właśnie **zadania odwrotne**. Nie potrzebujesz żadnych nowych wzorów do wkuwania! Wystarczy połączyć znane wzory na pola z prostymi równaniami, które już świetnie znasz.

## Cofanie wzoru krok po kroku – równoległobok i dwie wysokości

W równoległoboku mamy najprostszy możliwy wzór: $P = a \cdot h$. Jeśli znamy pole i bok $a$, wystarczy podstawić liczby i rozwiązać równanie z jedną niewiadomą:

```derivation
title: 'Przykład wprowadzający – Wyznaczanie wysokości równoległoboku'
intro: 'Dane: $P = 42\ \text{cm}^2$, $a = 7\ \text{cm}$. Szukamy wysokości $h$.'
steps:
  - label: 'Krok 1 – Podstawiamy znane liczby do wzoru $P = a \cdot h$'
    eq: '7 \cdot h = 42'
    op: 'Dzielimy obie strony równania przez $7$'
    why: 'Wysokość $h$ jest pomnożona przez $7$, więc dzielenie przez $7$ zostawi samo $h$ po lewej stronie.'
  - label: 'Krok 2 – Obliczamy wysokość'
    eq: 'h = 42 : 7'
    op: 'Wykonujemy dzielenie'
    why: 'Otrzymujemy długość szukanej wysokości w centymetrach.'
  - eq: 'h = 6\ \text{cm}'
result: 'Wysokość równoległoboku wynosi **$6\ \text{cm}$**.'
```

Ta sama idea pozwala rozwiązać ulubione zadanie konkursowe o **dwóch wysokościach równoległoboku**!

```derivation
title: 'Przykład 1 – Dwie wysokości równoległoboku'
intro: 'Równoległobok ma boki długości $12\ \text{cm}$ i $8\ \text{cm}$. Wysokość opuszczona na dłuższy bok wynosi $4\ \text{cm}$. Oblicz wysokość $h_2$ opuszczoną na krótszy bok.'
steps:
  - label: 'Krok 1 – Pole ze znanej pary bok–wysokość'
    text: 'Używamy pary, którą znamy w całości: dłuższy bok ($12\ \text{cm}$) i opuszczona na niego wysokość ($4\ \text{cm}$).'
    eq: 'P = 12 \cdot 4'
    op: 'Wykonujemy mnożenie'
    why: 'Pole równoległoboku jest takie samo niezależnie od tego, który bok wybierzemy jako podstawę.'
  - eq: 'P = 48\ \text{cm}^2'
    op: 'Zapisujemy równanie z krótszym bokiem ($8\ \text{cm}$) i szukaną wysokością $h_2$'
    why: 'Ten sam wynik $48\ \text{cm}^2$ musi wyjść, gdy pomnożymy krótszy bok przez drugą wysokość.'
  - label: 'Krok 2 – Równanie dla drugiej wysokości'
    eq: '8 \cdot h_2 = 48'
    op: 'Dzielimy obie strony przez $8$'
    why: 'Szukamy liczby, która pomnożona przez $8$ daje $48$.'
  - eq: 'h_2 = 48 : 8'
    op: 'Obliczamy iloraz'
    why: 'Otrzymujemy długość wysokości opuszczonej na krótszy bok.'
  - eq: 'h_2 = 6\ \text{cm}'
    note: 'Szybka kontrola intuicji: czy na krótszy bok powinna padać dłuższa wysokość? Tak – im mniejszy jeden czynnik, tym większy musi być drugi, żeby iloczyn nadal wynosił $48$!'
result: 'Wysokość opuszczona na krótszy bok wynosi **$6\ \text{cm}$**.'
```

## Tajemnica dwójki w mianowniku – trójkąt i romb

W zadaniach odwrotnych z trójkątem i rombem kryje się jedna bardzo częsta pułapka: zapominanie o **dwójce w mianowniku**.

```scene
model: matematyka/laboratorium-pol
title: Podwój pole – odzyskaj całą figurę
caption: 'Przesuń suwak „Przekształć”: kopia trójkąta albo trapezu obraca się o pół obrotu, a narożniki ramki przykrywają romb. Jedna kratka to 1 cm.'
height: 460
params: { figura: trojkat, a: 9, h: 6, c: 3 }
controls:
  - id: figura
    label: Figura
    type: choice
    value: trojkat
    options:
      - { value: trojkat, label: trójkąt }
      - { value: romb, label: romb }
      - { value: trapez, label: trapez }
  - { id: ruch, label: Przekształć, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: 'Trójkąt: znamy pole i podstawę'
    text: 'Trójkąt ma pole $27\ \text{cm}^2$ i podstawę $9\ \text{cm}$. Szukamy wysokości $h$.'
    state: { figura: trojkat, a: 9, h: 6, c: 3, ruch: 0 }
  - title: Dwa trójkąty – cały równoległobok
    text: 'Kopia dopełnia trójkąt do równoległoboku. Jego pole jest dwa razy większe: $2 \cdot 27 = 54\ \text{cm}^2$.'
    state: { figura: trojkat, a: 9, h: 6, c: 3, ruch: 100 }
  - title: Teraz dzielimy przez podstawę
    text: 'Równoległobok: $9 \cdot h = 54$, więc $h = 54 : 9 = 6\ \text{cm}$. Najpierw podwajamy pole, potem dzielimy.'
    focus: wysokosc
    state: { figura: trojkat, a: 9, h: 6, c: 3, ruch: 100 }
  - title: 'Romb: pole 40, przekątna 10'
    text: 'Romb ma pole $40\ \text{cm}^2$ i przekątną $e = 10\ \text{cm}$. Otaczamy go ramką $e \times f$.'
    state: { figura: romb, e: 10, f: 8, ruch: 0 }
  - title: Ramka to dwa romby
    text: 'Narożniki przykrywają romb, więc ramka ma pole $2 \cdot 40 = 80$. Stąd $10 \cdot f = 80$ i $f = 8\ \text{cm}$.'
    state: { figura: romb, e: 10, f: 8, ruch: 100 }
  - title: 'Trapez: brakuje podstawy'
    text: 'Trapez ma pole $36\ \text{cm}^2$, wysokość $4\ \text{cm}$ i dolną podstawę $10\ \text{cm}$. Górnej podstawy $b$ szukamy.'
    state: { figura: trapez, a: 10, b: 8, h: 4, d: 1, ruch: 0 }
  - title: Dwa trapezy – równoległobok
    text: 'Z dwóch trapezów powstaje równoległobok o podstawie $10 + b$ i polu $72$. Zatem $(10 + b) \cdot 4 = 72$, $10 + b = 18$, $b = 8\ \text{cm}$.'
    state: { figura: trapez, a: 10, b: 8, h: 4, d: 1, ruch: 100 }
parts:
  - id: podstawa
    name: Podstawa
    text: Niebieski bok figury.
  - id: wysokosc
    name: Wysokość
    text: Fioletowy odcinek prostopadły do podstawy.
  - id: kopia
    name: Kopia
    text: Taka sama figura obrócona o pół obrotu – razem z oryginałem daje równoległobok.
  - id: ramka
    name: Ramka rombu
    text: Prostokąt o bokach równych przekątnym rombu – ma dwa razy większe pole niż romb.
  - id: narozniki
    name: Narożniki ramki
    text: Cztery trójkąty, które po obróceniu przykrywają romb.
```

Pamiętasz z poprzedniej lekcji, że trójkąt jest **połową** równoległoboku, a romb jest **połową** prostokąta z przekątnych? Dlatego zanim podzielisz przez znany odcinek, najpierw **podwój pole**, żeby odzyskać cały równoległobok albo prostokąt (albo od razu skróć licznik z dwójką w mianowniku)!

```derivation
title: 'Przykład 2 – Szukamy wysokości trójkąta'
intro: 'Pole trójkąta wynosi $27\ \text{cm}^2$, a jego podstawa ma $9\ \text{cm}$. Jaką długość ma wysokość $h$ opuszczona na tę podstawę?'
steps:
  - label: 'Krok 1 – Podstawiamy dane do wzoru na pole trójkąta'
    eq: '\frac{9 \cdot h}{2} = 27'
    op: 'Mnożymy obie strony równania przez $2$'
    why: 'Trójkąt to połowa równoległoboku – podwajając pole, pozbywamy się dwójki z mianownika.'
  - eq: '9 \cdot h = 54'
    op: 'Dzielimy obie strony przez $9$'
    why: 'Dzielenie przez podstawę $9\ \text{cm}$ zostawia po lewej stronie samą wysokość $h$.'
  - eq: 'h = 6\ \text{cm}'
    op: 'Sprawdzamy wynik w oryginalnym wzorze na pole'
    why: 'Wstawiamy $h = 6\ \text{cm}$ z powrotem do wzoru, aby upewnić się, że pole wynosi dokładnie $27\ \text{cm}^2$.'
  - label: 'Krok 2 – Sprawdzenie'
    eq: '\frac{9 \cdot 6}{2} = 27\ \text{cm}^2'
    note: 'Mamy $9 \cdot 6 = 54$, a $54 : 2 = 27\ \text{cm}^2$ – zgadza się!'
result: 'Wysokość trójkąta wynosi **$6\ \text{cm}$**.'
```

```derivation
title: 'Przykład 3 – Szukamy drugiej przekątnej rombu'
intro: 'Pole rombu wynosi $40\ \text{cm}^2$, a jedna z jego przekątnych ma długość $e = 10\ \text{cm}$. Oblicz długość drugiej przekątnej $f$.'
steps:
  - label: 'Krok 1 – Podstawiamy dane do wzoru $P = \frac{e \cdot f}{2}$'
    eq: '\frac{10 \cdot f}{2} = 40'
    op: 'Skracamy $10$ z $2$ po lewej stronie'
    why: 'Liczba $10$ dzieli się przez $2$ ($10 : 2 = 5$), więc od razu pozbywamy się ułamka. Można też pomnożyć obie strony przez $2$, dostając $10 \cdot f = 80$.'
  - eq: '5 \cdot f = 40'
    op: 'Dzielimy obie strony przez $5$'
    why: 'Dzielenie przez $5$ zostawia po lewej stronie samą szukaną przekątną $f$.'
  - eq: 'f = 8\ \text{cm}'
    op: 'Sprawdzamy wynik we wzorze na pole rombu'
    why: 'Wstawiamy obie przekątne ($10\ \text{cm}$ i $8\ \text{cm}$), aby potwierdzić pole $40\ \text{cm}^2$.'
  - label: 'Krok 2 – Sprawdzenie'
    eq: '\frac{10 \cdot 8}{2} = 40\ \text{cm}^2'
    note: 'Wynik zgadza się w $100\%$!'
result: 'Druga przekątna rombu ma długość **$8\ \text{cm}$**.'
```

## Wyższy poziom – szukamy wysokości lub drugiej podstawy trapezu

Wzór na pole trapezu ma aż cztery litery: $P$, $a$, $b$ oraz $h$. Ale gdy trzy z nich są podane w zadaniu, czwarta pozostaje jedyną niewiadomą w prostym równaniu! Prześledź oba warianty krok po kroku.

```steps
title: Jak rozwiązywać zadania odwrotne z trapezem?
steps:
  - icon: '1️⃣'
    title: 'Zapisz wzór i podstaw wszystkie znane liczby'
    text: 'Zawsze zacznij od czystego wzoru $P = \frac{(a + b) \cdot h}{2}$. Wpisz znane wartości w odpowiednie miejsca, a szukaną wielkość zostaw jako literę ($h$ albo $b$).'
  - icon: '2️⃣'
    title: 'Wariant A: szukasz wysokości $h$'
    text: 'Najpierw dodaj obie znane podstawy w nawiasie, potem pomnóż obie strony przez $2$ (albo skróć z dwójką) i podziel przez otrzymaną sumę podstaw.'
  - icon: '3️⃣'
    title: 'Wariant B: szukasz drugiej podstawy $b$'
    text: 'Najpierw pozbądź się dwójki w mianowniku i wysokości za nawiasem, aby otrzymać sumę $a + b$, a na końcu odejmij znaną podstawę.'
  - icon: '✅'
    title: 'Zawsze zrób szybkie sprawdzenie'
    text: 'Wstaw wynik z powrotem do wzoru $P = \frac{(a + b) \cdot h}{2}$. Jeśli dostajesz dokładnie pole z treści zadania, wynik jest pewny na $100\%$!'
done: Potrafię wyznaczyć każdy brakujący wymiar trapezu!
```

```derivation
title: 'Przykład 4 (Wariant A) – Szukamy wysokości trapezu'
intro: 'Dane: $P = 45\ \text{cm}^2$, $a = 11\ \text{cm}$, $b = 4\ \text{cm}$. Szukamy wysokości $h$.'
steps:
  - label: 'Krok 1 – Podstawiamy znane liczby do wzoru na pole trapezu'
    eq: '\frac{(11 + 4) \cdot h}{2} = 45'
    op: 'Dodajemy długości podstaw w nawiasie'
    why: 'Znamy obie podstawy, więc od razu obliczamy ich sumę: $11 + 4 = 15$.'
  - eq: '\frac{15 \cdot h}{2} = 45'
    op: 'Mnożymy obie strony przez $2$'
    why: 'Podwojenie obu stron usuwa dwójkę z mianownika.'
  - eq: '15 \cdot h = 90'
    op: 'Dzielimy obie strony przez $15$'
    why: 'Dzielenie przez liczbę przy $h$ daje szukaną wysokość trapezu.'
  - eq: 'h = 6\ \text{cm}'
result: 'Wysokość trapezu wynosi **$6\ \text{cm}$**.'
```

```derivation
title: 'Przykład 5 (Wariant B) – Szukamy drugiej podstawy trapezu'
intro: 'Dane: $P = 36\ \text{cm}^2$, $a = 10\ \text{cm}$, $h = 4\ \text{cm}$. Szukamy drugiej podstawy $b$.'
steps:
  - label: 'Krok 1 – Podstawiamy znane liczby do wzoru na pole trapezu'
    eq: '\frac{(10 + b) \cdot 4}{2} = 36'
    op: 'Skracamy $4$ z $2$ w mianowniku'
    why: 'Wysokość $4$ dzieli się przez $2$ ($4 : 2 = 2$), więc ułamek natychmiast znika.'
  - eq: '(10 + b) \cdot 2 = 36'
    op: 'Dzielimy obie strony przez $2$'
    why: 'Usuwamy mnożenie za nawiasem, aby otrzymać samą sumę podstaw $10 + b$.'
  - eq: '10 + b = 18'
    op: 'Odejmujemy $10$ od obu stron równania'
    why: 'Skoro obie podstawy razem mają $18\ \text{cm}$, a jedna ma $10\ \text{cm}$, druga to ich różnica.'
  - eq: 'b = 8\ \text{cm}'
    op: 'Sprawdzamy wynik w oryginalnym wzorze'
    why: 'Podstawiamy $b = 8\ \text{cm}$ z powrotem do wzoru na pole trapezu.'
  - label: 'Krok 2 – Sprawdzenie'
    eq: '\frac{(10 + 8) \cdot 4}{2} = 36\ \text{cm}^2'
    note: 'Suma podstaw to $18\ \text{cm}$, a $18 \cdot 2 = 36\ \text{cm}^2$ – wynik jest pewny na $100\%$!'
result: 'Druga podstawa trapezu ma długość **$8\ \text{cm}$**.'
```

```callout
kind: uwaga
title: Najpierw zamień wszystko na tę samą jednostkę!
text: |-
  Zanim podstawisz liczby do równania, spójrz na jednostki! Jeśli pole rombu podano w **decymetrach kwadratowych** ($3\ \text{dm}^2$), a przekątną w **centymetrach** ($20\ \text{cm}$), nie wolno ich łączyć w jednym działaniu.

  Zamień najpierw wszystko na tę samą rodzinę jednostek: $3\ \text{dm}^2 = 300\ \text{cm}^2$ (albo $20\ \text{cm} = 2\ \text{dm}$). Dopiero wtedy licz równanie!
```

## Poćwicz w praktyce

```flashcards
title: Błyskawiczny trening cofania wzorów (policz w głowie, potem odwróć!)
cards:
  - { front: 'Prostokąt: $P = 56\ \text{cm}^2$, $a = 8\ \text{cm}$. Ile wynosi $b$?', back: '$b = 7\ \text{cm}$ (bo $8 \cdot 7 = 56$)' }
  - { front: 'Kwadrat: $P = 49\ \text{cm}^2$. Ile wynosi bok $a$ i obwód?', back: '$a = 7\ \text{cm}$ (bo $7 \cdot 7 = 49$), obwód $4 \cdot 7 = 28\ \text{cm}$' }
  - { front: 'Trójkąt: $P = 20\ \text{cm}^2$, $a = 8\ \text{cm}$. Ile wynosi $h$?', back: '$h = 5\ \text{cm}$ (po skróceniu: $4h = 20$)' }
  - { front: 'Romb: $P = 30\ \text{cm}^2$, $e = 10\ \text{cm}$. Ile wynosi $f$?', back: '$f = 6\ \text{cm}$ (po skróceniu: $5f = 30$)' }
  - { front: 'Trapez: $P = 24\ \text{cm}^2$, $a + b = 12\ \text{cm}$. Ile wynosi $h$?', back: '$h = 4\ \text{cm}$ (po skróceniu: $6h = 24$)' }
```

```reveal
title: Zadanie 1 – trójkątny żagiel przeciwsłoneczny
prompt: 'Żagiel przeciwsłoneczny na taras ma kształt trójkąta o powierzchni $18\ \text{m}^2$ i wysokości $4{,}5\ \text{m}$. Jaką długość ma podstawa tego żagla?'
hint: 'Podstaw liczby do wzoru $\frac{a \cdot h}{2} = P$. Najpierw pomnóż obie strony równania przez $2$.'
steps:
  - label: 'Krok 1 – Podstawiamy dane do wzoru na pole trójkąta'
    eq: '\frac{a \cdot 4{,}5}{2} = 18'
    op: 'Mnożymy obie strony równania przez $2$'
    why: 'Podwajamy pole trójkąta, żeby pozbyć się dzielenia przez $2$ i otrzymać cały równoległobok.'
  - eq: 'a \cdot 4{,}5 = 36'
    op: 'Dzielimy obie strony przez $4{,}5$'
    why: 'Chcemy zostawić po lewej stronie samą szukaną podstawę $a$.'
  - eq: 'a = 36 : 4{,}5'
    op: 'Przesuwamy przecinek o jedno miejsce w prawo (mnożymy obie liczby przez $10$)'
    why: 'Łatwiej podzielić przez liczbę całkowitą $45$ niż przez ułamek dziesiętny $4{,}5$.'
  - eq: 'a = 360 : 45'
    op: 'Wykonujemy dzielenie'
    why: 'Sprawdzamy, ile razy $45$ mieści się w $360$ ($8 \cdot 45 = 360$).'
  - eq: 'a = 8\ \text{m}'
    op: 'Sprawdzamy wynik we wzorze na pole trójkąta'
    why: 'Wstawiamy $a = 8\ \text{m}$ do wzoru, aby potwierdzić pole $18\ \text{m}^2$.'
  - label: 'Krok 2 – Sprawdzenie'
    eq: '\frac{8 \cdot 4{,}5}{2} = 18\ \text{m}^2'
    note: 'Po skróceniu $8$ z $2$ mamy $4 \cdot 4{,}5 = 18\ \text{m}^2$ – zgadza się!'
result: 'Podstawa żagla ma długość **$8\ \text{m}$**.'
```

```reveal
title: Zadanie 2 – lustro w kształcie rombu (uwaga na jednostki!)
prompt: 'Ozdobne lustro w kształcie rombu ma pole powierzchni $3\ \text{dm}^2$. Jedna z jego przekątnych ma długość $20\ \text{cm}$. Oblicz długość drugiej przekątnej w centymetrach.'
hint: 'Zamień najpierw $3\ \text{dm}^2$ na centymetry kwadratowe (pamiętaj: $1\ \text{dm}^2 = 100\ \text{cm}^2$).'
steps:
  - label: 'Krok 1 – Zamiana pola na centymetry kwadratowe'
    text: 'Przekątna jest w centymetrach, więc zamieniamy pole z $\text{dm}^2$ na $\text{cm}^2$ ($1\ \text{dm}^2 = 100\ \text{cm}^2$).'
    eq: '3\ \text{dm}^2 = 3 \cdot 100\ \text{cm}^2'
    op: 'Wykonujemy mnożenie'
    why: 'Wszystkie wielkości muszą być w tej samej rodzinie jednostek, zanim wstawimy je do wzoru.'
  - eq: 'P = 300\ \text{cm}^2'
    op: 'Podstawiamy dane do wzoru na pole rombu ($P = \frac{e \cdot f}{2}$)'
    why: 'Znamy pole ($300\ \text{cm}^2$) oraz jedną przekątną ($20\ \text{cm}$), szukamy drugiej przekątnej $f$.'
  - label: 'Krok 2 – Równanie ze wzoru na pole rombu'
    eq: '\frac{20 \cdot f}{2} = 300'
    op: 'Skracamy $20$ przez $2$'
    why: 'Dzielenie $20 : 2 = 10$ od razu usuwa kreskę ułamkową.'
  - eq: '10 \cdot f = 300'
    op: 'Dzielimy obie strony przez $10$'
    why: 'Zostawiamy po lewej stronie samą przekątną $f$.'
  - eq: 'f = 30\ \text{cm}'
    op: 'Sprawdzamy wynik we wzorze na pole rombu'
    why: 'Wstawiamy obie przekątne i sprawdzamy, czy otrzymamy $300\ \text{cm}^2 = 3\ \text{dm}^2$.'
  - label: 'Krok 3 – Sprawdzenie'
    eq: '\frac{20 \cdot 30}{2} = 300\ \text{cm}^2'
    note: 'A $300\ \text{cm}^2 = 3\ \text{dm}^2$ – dokładnie tyle, ile podano w zadaniu!'
result: 'Druga przekątna lustra ma długość **$30\ \text{cm}$**.'
```

```reveal
title: Zadanie 3 – ogródek w kształcie trapezu
prompt: 'Ogródek warzywny ma kształt trapezu o powierzchni $54\ \text{m}^2$ i wysokości $6\ \text{m}$. Dłuższa podstawa przy płocie sąsiada ma $11\ \text{m}$. Jaką długość ma krótsza podstawa ogródka?'
hint: 'Zapisz równanie $\frac{(11 + b) \cdot 6}{2} = 54$, skróć $6$ przez $2$, a potem wyznacz $11 + b$ oraz samo $b$.'
steps:
  - label: 'Krok 1 – Podstawiamy znane liczby do wzoru na pole trapezu'
    eq: '\frac{(11 + b) \cdot 6}{2} = 54'
    op: 'Skracamy $6$ z $2$ w mianowniku'
    why: 'Wysokość $6$ dzieli się bez reszty przez $2$ ($6 : 2 = 3$), więc pozbywamy się ułamka.'
  - eq: '(11 + b) \cdot 3 = 54'
    op: 'Dzielimy obie strony przez $3$'
    why: 'Uwalniamy nawias i otrzymujemy samą sumę podstaw $11 + b$.'
  - eq: '11 + b = 18'
    op: 'Odejmujemy $11$ od obu stron równania'
    why: 'Od sumy obu podstaw ($18\ \text{m}$) odejmujemy znaną dłuższą podstawę ($11\ \text{m}$).'
  - eq: 'b = 7\ \text{m}'
    op: 'Sprawdzamy wynik w oryginalnym wzorze na pole trapezu'
    why: 'Wstawiamy $b = 7\ \text{m}$ do wzoru i sprawdzamy, czy wyjdzie dokładnie $54\ \text{m}^2$.'
  - label: 'Krok 2 – Sprawdzenie'
    eq: '\frac{(11 + 7) \cdot 6}{2} = 54\ \text{m}^2'
    note: 'Suma podstaw to $18\ \text{m}$, a po skróceniu $6$ przez $2$ dostajemy $18 \cdot 3 = 54\ \text{m}^2$ – zgadza się!'
result: 'Krótsza podstawa ogródka ma długość **$7\ \text{m}$**.'
```

## Sprawdź się

```quiz
title: Zadania odwrotne z polami
questions:
  - question: 'Pole trójkąta wynosi $30\ \text{cm}^2$, a długość jego podstawy to $12\ \text{cm}$. Ile wynosi wysokość opuszczona na tę podstawę?'
    options:
      - text: '$5\ \text{cm}$'
        correct: true
      - text: '$2{,}5\ \text{cm}$'
        feedback: 'Pamiętaj o dwójce we wzorze na pole trójkąta! Najpierw pomnóż pole przez $2$: $30 \cdot 2 = 60$, dopiero potem podziel przez $12$.'
      - text: '$18\ \text{cm}$'
      - text: '$10\ \text{cm}$'
    explanation: |
      Podstawiamy dane do wzoru na pole trójkąta:

      $$
      \frac{12 \cdot h}{2} = 30
      $$

      Skracamy $12$ przez $2$:

      $$
      6 \cdot h = 30
      $$

      Dzielimy obie strony przez $6$:

      $$
      h = 5\ \text{cm}
      $$
  - question: 'Pole kwadratu wynosi $64\ \text{cm}^2$. Jaki jest jego obwód?'
    options:
      - text: '$32\ \text{cm}$'
        correct: true
      - text: '$8\ \text{cm}$'
        feedback: '$8\ \text{cm}$ to długość jednego boku kwadratu, a pytanie dotyczy całego obwodu ($4$ boki).'
      - text: '$16\ \text{cm}$'
        feedback: 'Kwadrat o polu $64\ \text{cm}^2$ ma bok $8\ \text{cm}$, bo $8 \cdot 8 = 64$. Obwód to $4 \cdot 8 = 32\ \text{cm}$.'
      - text: '$64\ \text{cm}$'
    explanation: |
      Wyznaczamy długość boku kwadratu ze wzoru na pole:

      $$
      a^2 = 64
      $$

      $$
      a = 8\ \text{cm}
      $$

      Obliczamy obwód kwadratu ($4$ równe boki):

      $$
      Obw = 4 \cdot 8 = 32\ \text{cm}
      $$
  - question: 'Pole rombu wynosi $45\ \text{cm}^2$, a jedna z jego przekątnych ma długość $9\ \text{cm}$. Jaką długość ma druga przekątna?'
    options:
      - text: '$10\ \text{cm}$'
        correct: true
      - text: '$5\ \text{cm}$'
        feedback: 'Sprawdź: dla przekątnych $9\ \text{cm}$ i $5\ \text{cm}$ pole wyniosłoby $\frac{9 \cdot 5}{2} = 22{,}5\ \text{cm}^2$, czyli dwa razy za mało!'
      - text: '$36\ \text{cm}$'
      - text: '$20\ \text{cm}$'
    explanation: |
      Podstawiamy dane do wzoru na pole rombu z przekątnymi:

      $$
      \frac{9 \cdot f}{2} = 45
      $$

      Mnożymy obie strony przez $2$:

      $$
      9 \cdot f = 90
      $$

      Dzielimy obie strony przez $9$:

      $$
      f = 10\ \text{cm}
      $$
  - question: 'Trapez ma pole $40\ \text{cm}^2$, wysokość $5\ \text{cm}$ i jedną z podstaw równą $6\ \text{cm}$. Ile wynosi druga podstawa tego trapezu?'
    options:
      - text: '$10\ \text{cm}$'
        correct: true
      - text: '$2\ \text{cm}$'
        feedback: 'Zapomniano o podwojeniu pola przed podzieleniem przez wysokość! Sprawdź: $\frac{(6 + 2) \cdot 5}{2} = 20\ \text{cm}^2 \neq 40\ \text{cm}^2$.'
      - text: '$16\ \text{cm}$'
        feedback: '$16\ \text{cm}$ to **suma obu podstaw** ($a + b = 16$). Odejmij jeszcze znaną podstawę $6\ \text{cm}$!'
      - text: '$8\ \text{cm}$'
    explanation: |
      Podstawiamy znane liczby do wzoru na pole trapezu:

      $$
      \frac{(6 + b) \cdot 5}{2} = 40
      $$

      Mnożymy obie strony przez $2$:

      $$
      (6 + b) \cdot 5 = 80
      $$

      Dzielimy obie strony przez $5$, aby wyznaczyć sumę podstaw:

      $$
      6 + b = 16
      $$

      Odejmujemy $6$ od obu stron:

      $$
      b = 10\ \text{cm}
      $$
  - question: 'Równoległobok ma boki długości $10\ \text{cm}$ i $5\ \text{cm}$. Wysokość opuszczona na dłuższy bok wynosi $3\ \text{cm}$. Ile wynosi wysokość opuszczona na krótszy bok?'
    options:
      - text: '$6\ \text{cm}$'
        correct: true
      - text: '$1{,}5\ \text{cm}$'
        feedback: 'Na krótszy bok musi padać **dłuższa** wysokość, żeby pole nadal wynosiło $30\ \text{cm}^2$!'
      - text: '$3\ \text{cm}$'
      - text: '$15\ \text{cm}$'
    explanation: |
      Najpierw obliczamy pole równoległoboku ze znanej pary bok–wysokość:

      $$
      P = 10 \cdot 3 = 30\ \text{cm}^2
      $$

      To samo pole dzielimy przez krótszy bok ($5\ \text{cm}$):

      $$
      5 \cdot h_2 = 30
      $$

      $$
      h_2 = 6\ \text{cm}
      $$
```

## Podsumowanie

- W zadaniach odwrotnych nie uczymy się osobnych wzorów – zapisujemy zwykły wzór na pole, podstawiamy znane dane i rozwiązujemy proste równanie.
- W **trójkącie**, **rombie** (z przekątnymi) i **trapezie** zawsze pamiętaj o **dwójce w mianowniku**: na początku przemnóż obie strony przez $2$ albo skróć parzysty czynnik z licznika.
- W **równoległoboku** obie pary bok–wysokość dają to samo pole ($a \cdot h_1 = b \cdot h_2$).
- Zawsze sprawdzaj **zgodność jednostek** na starcie oraz wykonuj krótkie **sprawdzenie wyniku** na końcu.
