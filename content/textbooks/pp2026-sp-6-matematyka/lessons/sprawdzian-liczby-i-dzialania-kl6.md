---
title: 'Sprawdzian: liczby wymierne i rachunki'
requirements: ["kl4-6.1.27", "kl4-6.1.28", "kl4-6.1.29", "kl4-6.1.32", "kl4-6.1.36", "kl4-6.1.37"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz umiejętność wykonywania rachunków łączących ułamki zwykłe, dziesiętne i liczby ujemne,'
  - 'zweryfikujesz poprawność obliczania potęg ułamków oraz stosowania kolejności działań z nawiasami,'
  - 'ocenisz swoją biegłość w dzieleniu ułamków dziesiętnych, szacowaniu wyników i rozwiązywaniu zadań z kontekstem,'
  - 'określisz za pomocą tabeli samooceny, które tematy masz opanowane, a które warto jeszcze powtórzyć.'
keywords: [sprawdzian, liczby wymierne, ułamki, potęgi ułamków, kolejność działań, liczby ujemne, szacowanie]
---

## Jak korzystać ze sprawdzianu

Ten sprawdzian pozwala spokojnie zweryfikować wszystkie umiejętności z Rozdziału 1. Pamiętaj: **błąd to wskazówka, nie porażka** – jeśli któreś zadanie sprawi trudność, tabela samooceny na końcu pokaże dokładnie, do której lekcji wrócić.

```callout
kind: wskazowka
title: Zasady pracy ze sprawdzianem
text: 'Przygotuj czystą kartkę, długopis i zegarek. Rozwiąż wszystkie zadania **samodzielnie**, bez kalkulatora, zanim sprawdzisz odpowiedzi. Na cały sprawdzian (8 pytań testowych i 3 zadania otwarte – łącznie **17 punktów**) przeznacz około 35–40 minut, a ostatnie 5 minut wykorzystaj na sprawdzenie obliczeń i znaków.'
```

## Część I – zadania zamknięte (8 punktów)

W pytaniach od 1 do 7 dokładnie jedna odpowiedź jest poprawna (po $1$ punkcie). W pytaniu 8 zaznacz **wszystkie** zdania prawdziwe ($1$ punkt za komplet poprawnych wyborów).

```quiz
title: 'Sprawdzian – część testowa (8 pytań)'
questions:
  - question: 'Z pętli o godzinie 7:30 jednocześnie wyruszyły dwa tramwaje: linia 4 kursuje co 10 minut, a linia 9 co 15 minut. O której godzinie oba tramwaje znów wyruszą z pętli dokładnie w tym samym momencie?'
    options:
      - text: 'o 8:00'
        correct: true
      - text: 'o 7:55'
        feedback: 'Dodanie 10 + 15 = 25 minut nie daje wspólnej wielokrotności – po 25 minutach żaden z nich nie ma odjazdu.'
      - text: 'o 7:35'
        feedback: '5 minut to NWD(10, 15), ale spotkanie musi nastąpić nie wcześniej niż po 15 minutach!'
      - text: 'o 9:00'
        feedback: '10 · 15 = 150 minut to wspólna wielokrotność, ale nie najmniejsza – spotkają się znacznie wcześniej.'
    explanation: 'Szukamy NWW(10, 15) = 30 minut. 7:30 + 30 min = 8:00.'
  - question: 'Ile wynosi dokładna wartość wyrażenia $0{,}6 \cdot \frac{5}{6} + \frac{1}{3}$?'
    options:
      - text: '$\frac{5}{6}$'
        correct: true
      - text: '$0{,}83$'
        feedback: '0,83 to tylko przybliżenie! Ponieważ pojawia się 1/3, cały rachunek trzeba wykonać dokładnie w ułamkach zwykłych.'
      - text: '$\frac{7}{6}$'
        feedback: 'Sprawdź pierwszy iloczyn: 0,6 · 5/6 = (3/5) · (5/6) = 3/6 = 1/2, a 1/2 + 1/3 = 5/6.'
      - text: '$\frac{2}{3}$'
        feedback: 'Sprowadź 1/2 i 1/3 do wspólnego mianownika 6: 3/6 + 2/6 = 5/6.'
    explanation: 'Zamieniamy 0,6 = 3/5. Najpierw mnożenie: (3/5) · (5/6) = 3/6 = 1/2. Potem dodawanie: 1/2 + 1/3 = 3/6 + 2/6 = 5/6.'
  - question: 'Oblicz iloraz $5{,}4 : 0{,}18$.'
    options:
      - text: '$30$'
        correct: true
      - text: '$3$'
        feedback: 'Przesuń przecinek o dwa miejsca w obu liczbach: 5,4 zamienia się w 540, a nie 54!'
      - text: '$0{,}3$'
        feedback: 'Dzielenie przez mały ułamek 0,18 daje wynik znacznie większy od 5,4.'
      - text: '$300$'
        feedback: 'Sprawdź mnożeniem: 300 · 0,18 = 54, czyli dziesięć razy za dużo.'
    explanation: 'Przesuwamy przecinek o 2 miejsca w prawo w obu liczbach: 5,4 : 0,18 = 540 : 18 = 30.'
  - question: 'Jaka jest odległość na osi liczbowej między liczbami $-3\frac{1}{2}$ oraz $-1\frac{1}{4}$?'
    options:
      - text: '$2\frac{1}{4}$'
        correct: true
      - text: '$4\frac{3}{4}$'
        feedback: 'Obie liczby leżą po tej samej (ujemnej) stronie zera, więc nie dodajemy ich odległości od zera!'
      - text: '$-2\frac{1}{4}$'
        feedback: 'Odległość na osi liczbowej nigdy nie jest ujemna!'
      - text: '$2\frac{3}{4}$'
        feedback: 'Sprawdź odejmowanie ułamków: 3,5 - 1,25 = 2,25 = 2 1/4.'
    explanation: 'Większa liczba to -1 1/4 = -1,25, mniejsza to -3 1/2 = -3,5. Odległość: -1,25 - (-3,5) = 3,5 - 1,25 = 2,25 = 2 1/4.'
  - question: 'Oblicz wartość wyrażenia $(-2{,}4) : 0{,}6 - (-5)$.'
    options:
      - text: '$1$'
        correct: true
      - text: '$-9$'
        feedback: 'Dwa minusy obok siebie zamieniają się w plus: -4 - (-5) = -4 + 5 = 1.'
      - text: '$9$'
        feedback: 'W dzieleniu (-2,4) : 0,6 mamy różne znaki, więc wychodzi -4, a nie +4.'
      - text: '$-1$'
        feedback: 'W wyrażeniu -4 + 5 wygrywa liczba dodatnia (5 > 4), więc wynik to +1.'
    explanation: 'Najpierw dzielenie: (-2,4) : 0,6 = -24 : 6 = -4. Następnie -4 - (-5) = -4 + 5 = 1.'
  - question: 'Oblicz wartość sumy $\left(\frac{3}{5}\right)^2 + 0{,}2^2$.'
    options:
      - text: '$0{,}4$'
        correct: true
      - text: '$0{,}76$'
        feedback: '0,2² = 0,2 · 0,2 = 0,04 (dwa miejsca po przecinku, a nie 0,4!).'
      - text: '$1{,}6$'
        feedback: 'Pamiętaj, że potęgowanie to mnożenie liczby przez siebie, nie przez 2.'
      - text: '$1{,}84$'
        feedback: 'W (3/5)² podnosimy do kwadratu cały ułamek: 9/25 = 0,36, a nie 9/5 = 1,8.'
    explanation: '(3/5)² = 9/25 = 0,36 oraz 0,2² = 0,04. Razem: 0,36 + 0,04 = 0,4.'
  - question: 'Oblicz wartość wyrażenia $25 - \left[3 + 2 \cdot (7 - 4)^2\right]$.'
    options:
      - text: '$4$'
        correct: true
      - text: '$-20$'
        feedback: 'W nawiasie kwadratowym najpierw mnożymy 2 · 9 = 18, a nie (3 + 2) · 9 = 45!'
      - text: '$21$'
        feedback: '21 to dopiero wartość nawiasu kwadratowego – na koniec trzeba policzyć 25 - 21.'
      - text: '$10$'
        feedback: 'Sprawdź potęgę w nawiasie: (7 - 4)² = 3² = 9, nie 3 · 2 = 6.'
    explanation: 'Kolejno: (7 - 4)² = 3² = 9; wewnątrz nawiasu kwadratowego 3 + 2 · 9 = 3 + 18 = 21; na końcu 25 - 21 = 4.'
  - question: 'Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: '$-\frac{2}{5} > -\frac{1}{2}$'
        correct: true
      - text: 'Zaokrąglenie liczby $0{,}1(6)$ do części setnych wynosi $0{,}17$.'
        correct: true
      - text: '$\frac{3^2}{4} = \frac{9}{16}$'
        feedback: 'Brak nawiasu oznacza, że potęgujemy tylko licznik: 3²/4 = 9/4 = 2 1/4.'
      - text: 'Iloczyn $48{,}7 \cdot 20{,}4$ jest mniejszy niż $500$.'
        feedback: 'Oszacuj czynniki: 50 · 20 = 1000 – wynik jest bliski 1000, a nie poniżej 500!'
    explanation: '-2/5 = -0,4 leży bliżej zera niż -1/2 = -0,5, więc -2/5 > -1/2. Liczba 0,1(6) = 0,1666... zaokrąglona do setnych daje 0,17.'
```

## Część II – zadania otwarte (9 punktów)

Zapisz pełne obliczenia i odpowiedzi na kartce. Następnie odkryj rozwiązania wzorcowe i policz swoje punkty według krótkiego klucza.

```reveal
title: 'Zadanie 1 (3 pkt) – ułamki, potęgi i kolejność działań'
prompt: 'Oblicz krok po kroku dokładną wartość wyrażenia: $\left(1\frac{1}{2}\right)^2 - 0{,}5 \cdot \left(\frac{2}{3} + 0{,}5\right) \cdot 3$.'
hint: 'Zamień liczbę mieszaną na ułamek niewłaściwy, a w nawiasie zamień $0{,}5$ na $\frac{1}{2}$, bo obok stoi ułamek okresowy $\frac{2}{3}$.'
answer: |
  **Rozwiązanie wzorcowe:**
  1. Potęga liczby mieszanej **(1 pkt)**:
     $$\left(1\frac{1}{2}\right)^2 = \left(\frac{3}{2}\right)^2 = \frac{9}{4}$$
  2. Obliczenie nawiasu i iloczynu **(1 pkt)**:
     - W nawiasie: $\frac{2}{3} + 0{,}5 = \frac{2}{3} + \frac{1}{2} = \frac{4}{6} + \frac{3}{6} = \frac{7}{6}$.
     - Mnożenie od lewej do prawej: $0{,}5 \cdot \frac{7}{6} \cdot 3 = \frac{1}{2} \cdot \frac{7}{6} \cdot 3 = \frac{21}{12} = \frac{7}{4}$.
  3. Końcowe odejmowanie **(1 pkt)**:
     $$\frac{9}{4} - \frac{7}{4} = \frac{2}{4} = \mathbf{\frac{1}{2}} \quad (\text{lub } \mathbf{0{,}5})$$
```

```reveal
title: 'Zadanie 2 (3 pkt) – zimowa doba w schronisku'
prompt: |
  W górskim schronisku o godzinie **6:00** termometr wskazywał **$-7{,}5\ ^\circ\text{C}$**. Do południa temperatura wzrosła o **$9{,}2\ ^\circ\text{C}$**, a następnie do północy spadła do **$-4{,}8\ ^\circ\text{C}$**.
  - (a) Jaka temperatura była w południe?
  - (b) O ile stopni obniżyła się temperatura między południem a północą?
  - (c) O której godzinie było chłodniej: o 6:00 czy o północy, i o ile stopni?
hint: 'W (b) i (c) obliczasz różnicę temperatur, czyli odległość na osi liczbowej: większa minus mniejsza.'
answer: |
  **Rozwiązanie wzorcowe:**
  - **(a) Temperatura w południe (1 pkt):**
    $$-7{,}5 + 9{,}2 = \mathbf{1{,}7\ ^\circ\text{C}}$$
  - **(b) Spadek między południem a północą (1 pkt):**
    $$1{,}7 - (-4{,}8) = 1{,}7 + 4{,}8 = \mathbf{6{,}5\ ^\circ\text{C}}$$
  - **(c) Porównanie 6:00 i północy (1 pkt):**
    Ponieważ $-7{,}5 < -4{,}8$, chłodniej było o **6:00**. Różnica wynosi:
    $$-4{,}8 - (-7{,}5) = -4{,}8 + 7{,}5 = \mathbf{2{,}7\ ^\circ\text{C}}$$
```

```reveal
title: 'Zadanie 3 (3 pkt) – detektyw błędów i szacowanie budżetu'
prompt: |
  (a) Ktoś obliczył wyrażenie $16 : 4 \cdot 2 - \frac{2^2}{5}$ następująco: *„$4 \cdot 2 = 8$, więc $16 : 8 = 2$; dalej $\frac{2^2}{5} = \frac{4}{25} = 0{,}16$; wynik to $2 - 0{,}16 = 1{,}84$”*. Wskaż **dwa błędy** w tym rachunku i podaj poprawny wynik.
  (b) Masz **$80\ \text{zł}$** i chcesz kupić **4 książki po $19{,}60\ \text{zł}$** każda. Wykaż za pomocą **szacowania** (bez dokładnego mnożenia z przecinkiem!), czy wystarczy Ci pieniędzy.
hint: 'W (a) sprawdź kolejność dzielenia i mnożenia oraz brak nawiasu przy potędze ułamka. W (b) zaokrąglij cenę książki w górę do pełnych dziesiątek złotych.'
answer: |
  **Rozwiązanie wzorcowe:**
  - **(a) Dwa błędy i poprawny wynik (2 pkt):**
    1. Błąd kolejności działań: $16 : 4 \cdot 2$ liczymy **od lewej do prawej**, czyli $4 \cdot 2 = 8$ (a nie $16 : 8 = 2$).
    2. Błąd nawiasu przy potędze: w $\frac{2^2}{5}$ bez nawiasu podnosimy do kwadratu tylko licznik, więc $\frac{2^2}{5} = \frac{4}{5} = 0{,}8$ (a nie $\frac{4}{25}$).
    Poprawne obliczenie: $8 - 0{,}8 = \mathbf{7{,}2}$ (czyli $7\frac{1}{5}$).
  - **(b) Szacowanie budżetu (1 pkt):**
    Zaokrąglamy cenę jednej książki **w górę**: $19{,}60\ \text{zł} < 20\ \text{zł}$.
    Koszt czterech książek jest więc mniejszy niż $4 \cdot 20\ \text{zł} = 80\ \text{zł}$.
    **Odpowiedź:** Kwoty $80\ \text{zł}$ **na pewno wystarczy** (zostanie nawet drobna reszta).
```

## Tabela samooceny – co już umiesz, a do czego warto wrócić?

Zsumuj punkty z części I (maks. $8$ pkt) i części II (maks. $9$ pkt) – łącznie możesz zdobyć **$17$ punktów**:
- **15–17 pkt**: znakomite opanowanie rachunków – śmiało ruszaj do Rozdziału 2 (Procenty i finanse)!
- **11–14 pkt**: bardzo solidne podstawy – przejrzyj z tabelki poniżej tylko te 1–2 tematy, w których pojawiły się drobne potknięcia.
- **poniżej 11 pkt**: świetna diagnoza przed klasówką! Wróć do wybranych lekcji i jeszcze raz przerób zadania typu „Detektyw błędów”.

| Jeśli pomyłka dotyczyła... | Wróć do lekcji |
| :--- | :--- |
| cech podzielności, reszt albo rozróżniania NWD i NWW | Podzielność, rozkład na czynniki, NWD i NWW w zadaniach |
| ułamków okresowych, zaokrąglania lub dzielenia przez przesuwanie przecinka | Ułamki zwykłe i dziesiętne w jednym rachunku |
| porównywania liczb ujemnych, podwójnego minusa albo odległości na osi | Liczby ujemne i wymierne: oś, znaki i odległość |
| nawiasów przy potęgach ułamków, liczb mieszanych lub kolejności działań | Potęgi ułamków, nawiasy i bezpieczna kolejność działań |
| oceny rzędu wielkości lub szacowania z góry i z dołu | Szacowanie wyników i mądre używanie kalkulatora |
