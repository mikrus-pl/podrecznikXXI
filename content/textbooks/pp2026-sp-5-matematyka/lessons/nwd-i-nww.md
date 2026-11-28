---
title: 'NWD i NWW – wspólne dzielniki i wspólne wielokrotności'
requirements: ["kl4-6.1.6", "kl4-6.1.7"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz znaczenie skrótów NWD i NWW na przykładach z życia codziennego,
  - wyznaczysz NWD i NWW dwóch liczb zarówno z wypisywania, jak i z rozkładu na czynniki pierwsze,
  - rozpoznasz w zadaniu tekstowym, kiedy szukać NWD, a kiedy NWW,
  - zastosujesz przypadki szczególne (gdy jedna liczba dzieli drugą lub gdy liczby są względnie pierwsze).
keywords: [NWD, NWW, największy wspólny dzielnik, najmniejsza wspólna wielokrotność, liczby względnie pierwsze, rozkład na czynniki pierwsze]
---

## Dwie codzienne zagadki: wstążki i autobusy

Matematyka potrafi rozwiązać dwie bardzo częste, ale zupełnie różne sytuacje z życia. Zobacz obie naraz!

### Zagadka 1: Cięcie wstążek bez odpadów (NWD)

Nina przygotowuje dekoracje na szkolny festyn. Ma dwie wstążki: niebieską o długości **36 cm** i żółtą o długości **48 cm**. Chce pociąć obie wstążki na **równe, możliwie najdłuższe kawałki**, tak aby nie wyrzucić ani centymetra na ścinki. Jaką długość musi mieć każdy kawałek?

Szukamy długości, która dzieli bez reszty zarówno $36$, jak i $48$ – czyli **wspólnego dzielnika**! Wypiszmy wszystkie dzielniki obu liczb:
- $D_{36} = \{\mathbf{1}, \mathbf{2}, \mathbf{3}, \mathbf{4}, \mathbf{6}, 9, \mathbf{12}, 18, 36\}$
- $D_{48} = \{\mathbf{1}, \mathbf{2}, \mathbf{3}, \mathbf{4}, \mathbf{6}, 8, \mathbf{12}, 16, 24, 48\}$

Wspólne dzielniki to $1, 2, 3, 4, 6$ i **$12$**. Skoro kawałki mają być możliwie najdłuższe, wybieramy największy z nich – **$12\text{ cm}$**! Nina dostanie $36 : 12 = 3$ niebieskie kawałki i $48 : 12 = 4$ żółte (razem $7$ równych kawałków bez ścinków!).

Zapisujemy:
$$\text{NWD}(36, 48) = 12$$

### Zagadka 2: Dwa autobusy na przystanku (NWW)

O godzinie **8:00** z przystanku pod szkołą odjeżdżają jednocześnie dwa autobusy. Linia A kursuje co **12 minut**, a linia B co **18 minut**. O której godzinie oba autobusy znów spotkają się na przystanku i odjadą razem?

Wypiszmy minuty po godzinie 8:00, w których odjeżdża każda linia (to nic innego jak dodatnie wielokrotności!):
- Linia A (co $12$ min): $12, \ 24, \ \mathbf{36}, \ 48, \ 60, \ \mathbf{72}, \ 84, \dots$
- Linia B (co $18$ min): $18, \ \mathbf{36}, \ 54, \ \mathbf{72}, \ 90, \dots$

Pierwsze wspólne spotkanie nastąpi po **$36$ minutach** – dokładnie o godzinie **8:36** (a kolejne o 9:12, 9:48 itd.).

Zapisujemy:
$$\text{NWW}(12, 18) = 36$$

```callout
kind: definicja
title: NWD i NWW
text: |
  - **NWD** (**Największy Wspólny Dzielnik**) liczb $a$ i $b$ to największa liczba naturalna, która dzieli bez reszty zarówno $a$, jak i $b$.
  - **NWW** (**Najmniejsza Wspólna Wielokrotność**) liczb $a$ i $b$ to najmniejsza **dodatnia** liczba naturalna, która jest wielokrotnością zarówno $a$, jak i $b$.
```

## Jak liczyć NWD i NWW z rozkładu na czynniki pierwsze?

Dla małych liczb łatwo wypisać dzielniki albo wielokrotności. Ale co zrobić dla liczb takich jak **$72$ i $120$** albo **$42$ i $60$**? Tu właśnie błyszczy **rozkład na czynniki pierwsze** z poprzedniej lekcji!

Zrozum, **dlaczego** ten sposób działa na klockach pierwszych:

1. **NWD (część wspólna pudełek)**: spójrz na rozkłady $36$ i $48$:
   - $36 = \mathbf{2} \cdot \mathbf{2} \cdot \mathbf{3} \cdot 3$
   - $48 = \mathbf{2} \cdot \mathbf{2} \cdot 2 \cdot 2 \cdot \mathbf{3}$
   
   Aby liczba dzieliła jednocześnie $36$ i $48$, może używać **tylko tych klocków pierwszych, które występują w obu rozkładach naraz**! Mamy wspólne dwie dwójki i jedną trójkę. Wymnażamy wspólną część:
   $$\text{NWD}(36, 48) = 2 \cdot 2 \cdot 3 = 12$$

2. **NWW (najmniejsze pudełko mieszczące oba zestawy)**: spójrz na rozkłady $12$ i $18$:
   - $12 = 2 \cdot 2 \cdot 3$
   - $18 = 2 \cdot 3 \cdot 3$
   
   Szukamy najmniejszej liczby, której rozkład zawiera w sobie cały zestaw dla $12$ ORAZ cały zestaw dla $18$:
   - Bierzemy najpierw **cały rozkład pierwszej liczby**: $2 \cdot 2 \cdot 3$ (to już gwarantuje podzielność przez $12$).
   - Zaglądamy do drugiej liczby ($2 \cdot 3 \cdot 3$): jedną dwójkę i jedną trójkę już mamy w naszym pudełku! Brakuje tylko **jednej dodatkowej trójki** – więc dopisujemy tylko ją!
   $$\text{NWW}(12, 18) = (2 \cdot 2 \cdot 3) \cdot 3 = 36$$

```steps
title: Wyznaczamy NWD i NWW liczb 24 i 36 krok po kroku
steps:
  - icon: 🧱
    text: '**Krok 1 (Rozkład)**: Rozkładamy obie liczby na czynniki pierwsze: $24 = 2 \cdot 2 \cdot 2 \cdot 3$ oraz $36 = 2 \cdot 2 \cdot 3 \cdot 3$.'
  - icon: 🤝
    text: '**Krok 2 (Wspólne pary → NWD)**: Zakreślamy czynniki powtarzające się w obu rozkładach (jeden za jeden!): para dwójek, druga para dwójek i para trójek. Zostają wspólne: $2, 2, 3$.'
  - icon: ✂️
    text: '**Krok 3 (Wynik NWD)**: Mnożymy zakreślone wspólne czynniki: $\text{NWD}(24, 36) = 2 \cdot 2 \cdot 3 = \mathbf{12}$.'
  - icon: 🚌
    text: '**Krok 4 (Wynik NWW)**: Bierzemy całą pierwszą liczbę ($24 = 2 \cdot 2 \cdot 2 \cdot 3$) i domnażamy tylko te czynniki z drugiej liczby, które NIE zostały zakreślone (z $36$ została jedna niezakreślona trójka!): $\text{NWW}(24, 36) = 24 \cdot 3 = \mathbf{72}$.'
done: '$\text{NWD}(24, 36) = 12$ oraz $\text{NWW}(24, 36) = 72$'
```

## Ciekawe skróty i przypadki szczególne

Zanim zaczniesz rysować pionową kreskę, zerknij, czy liczby nie należą do jednego z dwóch błyskawicznych przypadków!

1. **Jedna liczba dzieli drugą** (np. **$6$ i $24$**):
   - Największym wspólnym dzielnikiem jest mniejsza liczba: $\text{NWD}(6, 24) = 6$.
   - Najmniejszą wspólną wielokrotnością jest większa liczba: $\text{NWW}(6, 24) = 24$.
2. **Brak wspólnych czynników pierwszych** (np. **$8$ i $15$**, bo $8 = 2^3$, a $15 = 3 \cdot 5$):
   - Jedyny wspólny dzielnik to **$1$**: $\text{NWD}(8, 15) = 1$. Takie liczby nazywamy **liczbami względnie pierwszymi** (zauważ, że same $8$ i $15$ są złożone, ale *względem siebie* nie dzielą żadnego klocka pierwszego!).
   - Wtedy NWW to po prostu iloczyn obu liczb: $\text{NWW}(8, 15) = 8 \cdot 15 = 120$.

```callout
kind: ciekawostka
title: Ukryta równość łącząca NWD i NWW!
text: |
  Policz iloczyn NWD i NWW dla naszych przykładów i porównaj go z iloczynem samych liczb:
  - Dla $12$ i $18$: $\text{NWD}(12, 18) \cdot \text{NWW}(12, 18) = 6 \cdot 36 = 216$ oraz $12 \cdot 18 = 216$!
  - Dla $24$ i $36$: $\text{NWD}(24, 36) \cdot \text{NWW}(24, 36) = 12 \cdot 72 = 864$ oraz $24 \cdot 36 = 864$!

  Dla każdych dwóch dodatnich liczb naturalnych $a$ i $b$ zachodzi piękny wzór:
  $$\text{NWD}(a, b) \cdot \text{NWW}(a, b) = a \cdot b$$
  To świetny sposób na błyskawiczne sprawdzenie swoich obliczeń!
```

## Jak rozpoznać w zadaniu tekstowym: NWD czy NWW?

Uczniowie często pytają: „skąd mam wiedzieć, czy w tym zadaniu trzeba policzyć NWD, czy NWW?”. Spójrz na prosty kompas:

| Pytanie w zadaniu | Szukane pojęcie | Rozmiar wyniku | Typowe historie |
| :--- | :---: | :--- | :--- |
| Dzielisz, tniesz, pakujesz w **największe równe** części bez reszty? | **NWD** | mniejszy lub równy podanym liczbom | cięcie wstążek lub desek, tworzenie identycznych paczek z owoców, układanie największych kwadratowych kafelków |
| Zdarzenia się **powtarzają i spotykają** albo kupujesz pełne paczki po równo? | **NWW** | większy lub równy podanym liczbom | dwa autobusy na przystanku, migające lampki, wspólny trening biegaczy, kupowanie parówek i bułek w równych ilościach |

## Poćwicz w praktyce

```match
title: Połącz wyrażenie lub sytuację z właściwą odpowiedzią
pairs:
  - { left: '$\text{NWD}(18, 24)$', right: '6' }
  - { left: '$\text{NWW}(6, 8)$', right: '24' }
  - { left: '$\text{NWD}(9, 14)$', right: '1 (liczby względnie pierwsze)' }
  - { left: '$\text{NWW}(5, 25)$', right: '25' }
  - { left: 'Dwa dzwony biją co 10 i co 15 sekund – kiedy razem?', right: 'Szukamy NWW(10, 15) = 30 s' }
  - { left: 'Pocięcie listew 20 cm i 35 cm na najdłuższe równe odcinki', right: 'Szukamy NWD(20, 35) = 5 cm' }
```

```reveal
title: Zadanie 1 – paczki owocowe na kiermasz (NWD)
prompt: 'Klasa V a zebrała **30 jabłek** i **42 mandarynki**. Uczniowie chcą przygotować **jak najwięcej identycznych paczek** (w każdej tyle samo jabłek i tyle samo mandarynek), zużywając wszystkie owoce. Ile paczek powstanie i co będzie w każdej z nich?'
hint: 'Liczba paczek musi dzielić bez reszty i 30, i 42 – szukamy więc $\text{NWD}(30, 42)$.'
answer: |
  Rozkładamy na czynniki pierwsze:
  - $30 = \mathbf{2} \cdot \mathbf{3} \cdot 5$
  - $42 = \mathbf{2} \cdot \mathbf{3} \cdot 7$

  Wspólne czynniki to $2$ i $3$, zatem:
  $$\text{NWD}(30, 42) = 2 \cdot 3 = \mathbf{6}$$

  Powstanie **6 identycznych paczek**. W każdej paczce znajdzie się $30 : 6 = \mathbf{5\text{ jabłek}}$ oraz $42 : 6 = \mathbf{7\text{ mandarynek}}$.
```

```reveal
title: Zadanie 2 – lampki na choince (NWW)
prompt: 'Na szkolnej choince dwa łańcuchy lampek błysnęły razem dokładnie o godzinie **16:00**. Czerwone lampki migają co **8 sekund**, a złote co **14 sekund**. Po ilu sekundach znów błysną razem? Ile razy błysną razem w ciągu pierwszych **3 minut** (nie licząc startu o 16:00)?'
hint: 'Wyznacz $\text{NWW}(8, 14)$, a potem przelicz $3$ minuty na sekundy ($180$ s) i sprawdź, ile razy zmieści się w nich wynik.'
answer: |
  Rozkładamy:
  - $8 = 2 \cdot 2 \cdot 2$
  - $14 = 2 \cdot 7$

  Bierzemy całą ósemkę ($2 \cdot 2 \cdot 2$) i dopisujemy brakującą siódemkę:
  $$\text{NWW}(8, 14) = 8 \cdot 7 = \mathbf{56\text{ sekund}}$$

  W ciągu $3\text{ minut} = 180\text{ sekund}$ lampki błysną razem po $56\text{ s}$, $112\text{ s}$ oraz $168\text{ s}$ (kolejny raz to $224\text{ s} > 180\text{ s}$).
  Razem błysną wspólnie **3 razy** (nie licząc chwili startowej).
```

```reveal
title: Zadanie 3 – podwójne wyzwanie ze sprawdzeniem
prompt: 'Wyznacz $\text{NWD}(42, 60)$ oraz $\text{NWW}(42, 60)$ za pomocą rozkładu na czynniki pierwsze. Na koniec sprawdź wynik za pomocą równości $\text{NWD}(a, b) \cdot \text{NWW}(a, b) = a \cdot b$.'
hint: 'Rozłóż $42 = 2 \cdot 3 \cdot 7$ oraz $60 = 2 \cdot 2 \cdot 3 \cdot 5$.'
answer: |
  Rozkłady na czynniki pierwsze:
  - $42 = \mathbf{2} \cdot \mathbf{3} \cdot 7$
  - $60 = \mathbf{2} \cdot 2 \cdot \mathbf{3} \cdot 5$

  1. Wspólne czynniki to $2$ i $3$:
     $$\text{NWD}(42, 60) = 2 \cdot 3 = \mathbf{6}$$
  2. Do całej liczby $60$ ($2 \cdot 2 \cdot 3 \cdot 5$) dopisujemy niezakreśloną siódemkę z $42$:
     $$\text{NWW}(42, 60) = 60 \cdot 7 = \mathbf{420}$$
  3. **Sprawdzenie**:
     $$\text{NWD} \cdot \text{NWW} = 6 \cdot 420 = 2520, \quad \text{a } 42 \cdot 60 = 2520$$
     Wszystko zgadza się co do joty!
```

## Sprawdź się

```quiz
title: NWD i NWW
questions:
  - question: 'Ile wynosi $\text{NWD}(28, 42)$?'
    options:
      - text: '14'
        correct: true
      - text: '7'
        feedback: '$7$ jest wspólnym dzielnikiem, ale nie największym – obie liczby dzielą się też przez $2$, więc wspólny dzielnik to $2 \cdot 7 = 14$.'
      - text: '2'
        feedback: '$2$ dzieli obie liczby, ale szukamy największego wspólnego dzielnika.'
      - text: '84'
        feedback: '$84$ to $\text{NWW}(28, 42)$, a pytanie dotyczy NWD!'
    explanation: '$28 = 2 \cdot 2 \cdot 7$, $42 = 2 \cdot 3 \cdot 7$. Wspólne czynniki to $2 \cdot 7 = 14$.'
  - question: 'Ile wynosi $\text{NWW}(15, 20)$?'
    options:
      - text: '60'
        correct: true
      - text: '5'
        feedback: '$5$ to $\text{NWD}(15, 20)$, a pytamy o najmniejszą wspólną wielokrotność!'
      - text: '300'
        feedback: '$300$ jest wspólną wielokrotnością, ale NIE najmniejszą! $15$ i $20$ spotykają się znacznie wcześniej.'
      - text: '40'
        feedback: '$40$ nie dzieli się przez $15$.'
    explanation: '$15 = 3 \cdot 5$, $20 = 2 \cdot 2 \cdot 5$. Bierzemy $20$ i dopisujemy brakującą trójkę: $20 \cdot 3 = 60$.'
  - question: 'Która para liczb jest parą liczb względnie pierwszych ($\text{NWD} = 1$)?'
    options:
      - text: '9 i 16'
        correct: true
      - text: '12 i 15'
        feedback: 'Obie dzielą się przez $3$, więc $\text{NWD}(12, 15) = 3$.'
      - text: '14 i 21'
        feedback: 'Obie dzielą się przez $7$, więc $\text{NWD}(14, 21) = 7$.'
      - text: '10 i 25'
        feedback: 'Obie dzielą się przez $5$, więc $\text{NWD}(10, 25) = 5$.'
    explanation: '$9 = 3^2$, a $16 = 2^4$ – nie mają ani jednego wspólnego czynnika pierwszego, więc $\text{NWD}(9, 16) = 1$.'
  - question: 'Tymek kupuje kiełbaski w paczkach po 6 sztuk oraz bułki w paczkach po 8 sztuk. Chce mieć dokładnie tyle samo kiełbasek, co bułek, kupując jak najmniej pełnych paczek. Ile sztuk każdego produktu kupi?'
    options:
      - text: '24'
        correct: true
      - text: '2'
        feedback: '$2$ to NWD(6, 8) – nie da się kupić 2 sztuk, skoro paczki mają po 6 i 8 sztuk!'
      - text: '48'
        feedback: '$48$ sztuk to wspólna wielokrotność, ale da się kupić mniej (4 paczki kiełbasek i 3 paczki bułek).'
      - text: '14'
        feedback: 'Tu dodano $6 + 8$, a potrzebujemy wspólnej wielokrotności.'
    explanation: 'Szukamy $\text{NWW}(6, 8) = 24$ (czyli $4$ paczki po $6$ kiełbasek i $3$ paczki po $8$ bułek).'
  - question: 'Dwa tramwaje odjechały razem z pętli o 7:15. Pierwszy kursuje co 12 minut, a drugi co 16 minut. O której godzinie odjadą razem po raz kolejny?'
    options:
      - text: '8:03'
        correct: true
      - text: '7:19'
        feedback: 'Policzenie NWD(12, 16) = 4 minuty nie ma tu sensu – po 4 minutach nie odjeżdża żaden z tramwajów!'
      - text: '7:47'
        feedback: 'Po 32 minutach odjedzie drugi tramwaj ($2 \cdot 16 = 32$), ale pierwszy odjeżdża po $24$ i $36$ minutach.'
      - text: '8:15'
        feedback: 'Sprawdź $\text{NWW}(12, 16)$: $12 = 2 \cdot 2 \cdot 3$, $16 = 2 \cdot 2 \cdot 2 \cdot 2$, więc $\text{NWW} = 16 \cdot 3 = 48$ minut!'
    explanation: '$\text{NWW}(12, 16) = 48$ minut. Dodajemy $48$ minut do $7:15$: $7:15 + 45\text{ min} = 8:00$, plus jeszcze $3\text{ min}$ daje **$8:03$**!'
```

## Podsumowanie

- **$\text{NWD}(a, b)$** (największy wspólny dzielnik) służy do **dzielenia, cięcia i pakowania** na największe równe części bez reszty; z rozkładu bierzemy **wspólne** czynniki pierwsze.
- **$\text{NWW}(a, b)$** (najmniejsza wspólna wielokrotność) służy do **spotkań powtarzających się zdarzeń** (autobusy, lampki, pełne paczki); bierzemy całą pierwszą liczbę i domnażamy tylko brakujące czynniki z drugiej.
- Jeśli $a$ dzieli $b$, to $\text{NWD}(a, b) = a$ oraz $\text{NWW}(a, b) = b$.
- Liczby o $\text{NWD}(a, b) = 1$ nazywamy **względnie pierwszymi** – wtedy $\text{NWW}(a, b) = a \cdot b$.
- Zawsze możesz sprawdzić wynik równością $\text{NWD}(a, b) \cdot \text{NWW}(a, b) = a \cdot b$.
