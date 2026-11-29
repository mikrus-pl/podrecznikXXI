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

- Dane: $P = 42\ \text{cm}^2$, $a = 7\ \text{cm}$. Szukamy $h$.
- Podstawiamy do wzoru:
$$
7 \cdot h = 42
$$
$$
h = 42 : 7 = 6\ \text{cm}
$$

Ta sama idea pozwala rozwiązać ulubione zadanie konkursowe o **dwóch wysokościach równoległoboku**!

**Przykład 1:** Równoległobok ma boki długości $12\ \text{cm}$ i $8\ \text{cm}$. Wysokość opuszczona na dłuższy bok wynosi $4\ \text{cm}$. Oblicz wysokość opuszczoną na krótszy bok.

1. Najpierw obliczamy pole równoległoboku, używając tej pary, którą znamy w całości ($12\ \text{cm}$ i $4\ \text{cm}$):
   $$P = 12 \cdot 4 = 48\ \text{cm}^2$$
2. To samo pole musi wyjść, gdy pomnożymy krótszy bok ($8\ \text{cm}$) przez drugą wysokość $h_2$:
   $$8 \cdot h_2 = 48 \implies h_2 = 48 : 8 = 6\ \text{cm}$$
3. Szybka kontrola intuicji: czy na krótszy bok powinna padać dłuższa wysokość? Tak – im mniejszy jeden czynnik, tym większy musi być drugi, żeby iloczyn nadal wynosił $48$!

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

**Przykład 2 (trójkąt):** Pole trójkąta wynosi $27\ \text{cm}^2$, a jego podstawa ma $9\ \text{cm}$. Jaką długość ma wysokość $h$ opuszczona na tę podstawę?

$$
\frac{9 \cdot h}{2} = 27 \qquad \text{(mnożymy obie strony przez } 2\text{)}
$$
$$
9 \cdot h = 54 \qquad \text{(dzielimy obie strony przez } 9\text{)}
$$
$$
h = 6\ \text{cm}
$$

**Sprawdzenie:** $\frac{9 \cdot 6}{2} = \frac{54}{2} = 27\ \text{cm}^2$. Zgadza się!

**Przykład 3 (romb):** Pole rombu wynosi $40\ \text{cm}^2$, a jedna z jego przekątnych ma długość $e = 10\ \text{cm}$. Oblicz długość drugiej przekątnej $f$.

$$
\frac{10 \cdot f}{2} = 40
$$

Tu możemy najpierw skrócić $10$ z $2$ (dostając $5 \cdot f = 40$) albo pomnożyć obie strony przez $2$ ($10 \cdot f = 80$). W obu przypadkach wychodzi:
$$
f = 8\ \text{cm}
$$

**Sprawdzenie:** $\frac{10 \cdot 8}{2} = 40\ \text{cm}^2$. Zgadza się!

## Wyższy poziom – szukamy wysokości lub drugiej podstawy trapezu

Wzór na pole trapezu ma aż cztery litery: $P$, $a$, $b$ oraz $h$. Ale gdy trzy z nich są podane w zadaniu, czwarta pozostaje jedyną niewiadomą w prostym równaniu! Prześledź oba warianty krok po kroku.

```steps
title: Jak rozwiązywać zadania odwrotne z trapezem?
steps:
  - icon: '1️⃣'
    title: 'Zapisz wzór i podstaw wszystkie znane liczby'
    text: 'Zawsze zacznij od czystego wzoru $P = \frac{(a + b) \cdot h}{2}$. Wpisz znane wartości w odpowiednie miejsca, a szukaną wielkość zostaw jako literę ($h$ albo $b$).'
  - icon: '2️⃣'
    title: 'Wariant A: szukasz wysokości $h$ (gdy znasz $P = 45\ \text{cm}^2$, $a = 11\ \text{cm}$, $b = 4\ \text{cm}$)'
    text: 'Podstawiasz: $\frac{(11 + 4) \cdot h}{2} = 45$, czyli $\frac{15 \cdot h}{2} = 45$. Mnożysz obie strony przez $2$: $15 \cdot h = 90$. Dzielisz przez $15$: $h = 6\ \text{cm}$.'
  - icon: '3️⃣'
    title: 'Wariant B: szukasz drugiej podstawy $b$ (gdy znasz $P = 36\ \text{cm}^2$, $a = 10\ \text{cm}$, $h = 4\ \text{cm}$)'
    text: 'Podstawiasz: $\frac{(10 + b) \cdot 4}{2} = 36$. Skracasz $4$ przez $2$: $(10 + b) \cdot 2 = 36$. Dzielisz obie strony przez $2$: $10 + b = 18$, stąd $b = 18 - 10 = 8\ \text{cm}$.'
  - icon: '✅'
    title: 'Zawsze zrób szybkie sprawdzenie'
    text: 'Wstaw wynik z powrotem do wzoru: $\frac{(10 + 8) \cdot 4}{2} = \frac{18 \cdot 4}{2} = 36\ \text{cm}^2$. Jeśli dostajesz dokładnie pole z treści zadania, wynik jest pewny na $100\%$!'
done: Potrafię wyznaczyć każdy brakujący wymiar trapezu!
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
  - { front: 'Prostokąt: $P = 56\ \text{cm}^2$, $a = 8\ \text{cm}$. Ile wynosi $b$?', back: '$8 \cdot b = 56 \implies b = 7\ \text{cm}$' }
  - { front: 'Kwadrat: $P = 49\ \text{cm}^2$. Ile wynosi bok $a$ i obwód?', back: '$a = 7\ \text{cm}$ (bo $7 \cdot 7 = 49$), obwód $4 \cdot 7 = 28\ \text{cm}$' }
  - { front: 'Trójkąt: $P = 20\ \text{cm}^2$, $a = 8\ \text{cm}$. Ile wynosi $h$?', back: '$\frac{8 \cdot h}{2} = 20 \implies 4h = 20 \implies h = 5\ \text{cm}$' }
  - { front: 'Romb: $P = 30\ \text{cm}^2$, $e = 10\ \text{cm}$. Ile wynosi $f$?', back: '$\frac{10 \cdot f}{2} = 30 \implies 5f = 30 \implies f = 6\ \text{cm}$' }
  - { front: 'Trapez: $P = 24\ \text{cm}^2$, $a + b = 12\ \text{cm}$. Ile wynosi $h$?', back: '$\frac{12 \cdot h}{2} = 24 \implies 6h = 24 \implies h = 4\ \text{cm}$' }
```

```reveal
title: Zadanie 1 – trójkątny żagiel przeciwsłoneczny
prompt: 'Żagiel przeciwsłoneczny na taras ma kształt trójkąta o powierzchni $18\ \text{m}^2$ i wysokości $4{,}5\ \text{m}$. Jaką długość ma podstawa tego żagla?'
hint: 'Podstaw liczby do wzoru $\frac{a \cdot h}{2} = P$. Najpierw pomnóż obie strony równania przez $2$.'
answer: |-
  $$\frac{a \cdot 4{,}5}{2} = 18 \qquad \mid \cdot 2$$
  $$a \cdot 4{,}5 = 36 \qquad \mid : 4{,}5$$
  $$a = 36 : 4{,}5 = 360 : 45 = 8\ \text{m}$$

  **Sprawdzenie:** $\frac{8 \cdot 4{,}5}{2} = 4 \cdot 4{,}5 = 18\ \text{m}^2$. Podstawa żagla ma długość $8\ \text{m}$.
```

```reveal
title: Zadanie 2 – lustro w kształcie rombu (uwaga na jednostki!)
prompt: 'Ozdobne lustro w kształcie rombu ma pole powierzchni $3\ \text{dm}^2$. Jedna z jego przekątnych ma długość $20\ \text{cm}$. Oblicz długość drugiej przekątnej w centymetrach.'
hint: 'Zamień najpierw $3\ \text{dm}^2$ na centymetry kwadratowe (pamiętaj: $1\ \text{dm}^2 = 100\ \text{cm}^2$).'
answer: |-
  Zamieniamy pole na centymetry kwadratowe:
  $$3\ \text{dm}^2 = 3 \cdot 100\ \text{cm}^2 = 300\ \text{cm}^2$$

  Układamy równanie ze wzoru na pole rombu:
  $$\frac{20 \cdot f}{2} = 300$$
  $$10 \cdot f = 300 \implies f = 30\ \text{cm}$$

  **Sprawdzenie:** $\frac{20 \cdot 30}{2} = 300\ \text{cm}^2 = 3\ \text{dm}^2$. Druga przekątna ma $30\ \text{cm}$.
```

```reveal
title: Zadanie 3 – ogródek w kształcie trapezu
prompt: 'Ogródek warzywny ma kształt trapezu o powierzchni $54\ \text{m}^2$ i wysokości $6\ \text{m}$. Dłuższa podstawa przy płocie sąsiada ma $11\ \text{m}$. Jaką długość ma krótsza podstawa ogródka?'
hint: 'Zapisz równanie $\frac{(11 + b) \cdot 6}{2} = 54$, skróć $6$ przez $2$, a potem wyznacz $11 + b$ oraz samo $b$.'
answer: |-
  $$\frac{(11 + b) \cdot 6}{2} = 54$$
  $$(11 + b) \cdot 3 = 54 \qquad \mid : 3$$
  $$11 + b = 18$$
  $$b = 18 - 11 = 7\ \text{m}$$

  **Sprawdzenie:** $\frac{(11 + 7) \cdot 6}{2} = \frac{18 \cdot 6}{2} = 18 \cdot 3 = 54\ \text{m}^2$. Krótsza podstawa ma $7\ \text{m}$.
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
    explanation: 'Z równania $\frac{12 \cdot h}{2} = 30$ otrzymujemy $6 \cdot h = 30$, czyli $h = 5\ \text{cm}$.'
  - question: 'Pole kwadratu wynosi $64\ \text{cm}^2$. Jaki jest jego obwód?'
    options:
      - text: '$32\ \text{cm}$'
        correct: true
      - text: '$8\ \text{cm}$'
        feedback: '$8\ \text{cm}$ to długość jednego boku kwadratu, a pytanie dotyczy całego obwodu ($4$ boki).'
      - text: '$16\ \text{cm}$'
        feedback: 'Kwadrat o polu $64\ \text{cm}^2$ ma bok $8\ \text{cm}$, bo $8 \cdot 8 = 64$. Obwód to $4 \cdot 8 = 32\ \text{cm}$.'
      - text: '$64\ \text{cm}$'
    explanation: 'Skoro $a^2 = 64$, to bok kwadratu wynosi $a = 8\ \text{cm}$. Jego obwód to $4 \cdot 8 = 32\ \text{cm}$.'
  - question: 'Pole rombu wynosi $45\ \text{cm}^2$, a jedna z jego przekątnych ma długość $9\ \text{cm}$. Jaką długość ma druga przekątna?'
    options:
      - text: '$10\ \text{cm}$'
        correct: true
      - text: '$5\ \text{cm}$'
        feedback: 'Sprawdź: dla przekątnych $9\ \text{cm}$ i $5\ \text{cm}$ pole wyniosłoby $\frac{9 \cdot 5}{2} = 22{,}5\ \text{cm}^2$, czyli dwa razy za mało!'
      - text: '$36\ \text{cm}$'
      - text: '$20\ \text{cm}$'
    explanation: 'Ze wzoru $\frac{9 \cdot f}{2} = 45$ mnożymy obie strony przez $2$: $9 \cdot f = 90$, stąd $f = 10\ \text{cm}$.'
  - question: 'Trapez ma pole $40\ \text{cm}^2$, wysokość $5\ \text{cm}$ i jedną z podstaw równą $6\ \text{cm}$. Ile wynosi druga podstawa tego trapezu?'
    options:
      - text: '$10\ \text{cm}$'
        correct: true
      - text: '$2\ \text{cm}$'
        feedback: 'Zapomniano o podwojeniu pola przed podzieleniem przez wysokość! Sprawdź: $\frac{(6 + 2) \cdot 5}{2} = 20\ \text{cm}^2 \neq 40\ \text{cm}^2$.'
      - text: '$16\ \text{cm}$'
        feedback: '$16\ \text{cm}$ to **suma obu podstaw** ($a + b = 16$). Odejmij jeszcze znaną podstawę $6\ \text{cm}$!'
      - text: '$8\ \text{cm}$'
    explanation: 'Z równania $\frac{(6 + b) \cdot 5}{2} = 40$ dostajemy $(6 + b) \cdot 5 = 80$, czyli $6 + b = 16$, a zatem $b = 10\ \text{cm}$.'
  - question: 'Równoległobok ma boki długości $10\ \text{cm}$ i $5\ \text{cm}$. Wysokość opuszczona na dłuższy bok wynosi $3\ \text{cm}$. Ile wynosi wysokość opuszczona na krótszy bok?'
    options:
      - text: '$6\ \text{cm}$'
        correct: true
      - text: '$1{,}5\ \text{cm}$'
        feedback: 'Na krótszy bok musi padać **dłuższa** wysokość, żeby pole nadal wynosiło $30\ \text{cm}^2$!'
      - text: '$3\ \text{cm}$'
      - text: '$15\ \text{cm}$'
    explanation: 'Pole równoległoboku to $10 \cdot 3 = 30\ \text{cm}^2$. Dzieląc to samo pole przez krótszy bok, dostajemy $h_2 = 30 : 5 = 6\ \text{cm}$.'
```

## Podsumowanie

- W zadaniach odwrotnych nie uczymy się osobnych wzorów – zapisujemy zwykły wzór na pole, podstawiamy znane dane i rozwiązujemy proste równanie.
- W **trójkącie**, **rombie** (z przekątnymi) i **trapezie** zawsze pamiętaj o **dwójce w mianowniku**: na początku przemnóż obie strony przez $2$ albo skróć parzysty czynnik z licznika.
- W **równoległoboku** obie pary bok–wysokość dają to samo pole ($a \cdot h_1 = b \cdot h_2$).
- Zawsze sprawdzaj **zgodność jednostek** na starcie oraz wykonuj krótkie **sprawdzenie wyniku** na końcu.
