---
title: 'Powtórka: równania i zadania tekstowe'
requirements: ["kl7-8.VI.1", "kl7-8.VI.2", "kl7-8.VI.3", "kl7-8.VI.4"]
minutes: 45
status: szkic
goals:
  - 'uporządkujesz wszystkie umiejętności z działu o równaniach przed sprawdzianem,'
  - 'utrwalisz sprawdzanie liczb całkowitych i wymiernych oraz rozwiązywanie równań z nawiasami i ułamkami,'
  - 'rozpoznasz bez wahania równanie oznaczone, tożsamościowe i sprzeczne,'
  - 'przećwiczysz zadania tekstowe z jedną oraz z dwiema niewiadomymi.'
keywords: [powtórka, równanie pierwszego stopnia, sprawdzanie rozwiązania, NWW mianowników, równanie tożsamościowe, równanie sprzeczne, zadania tekstowe, metoda podstawiania]
---

## Mapa działu – cztery filary równań

Przed sprawdzianem spójrz na cały rozdział z lotu ptaka. Wszystkie zagadnienia układają się w cztery klarowne filary.

| filar | co potrafisz zrobić | na co szczególnie uważać |
|---|---|---|
| **1. Sprawdzanie rozwiązań** | Podstawiasz liczbę całkowitą (w równaniach 1., 2. i 3. stopnia) lub wymierną (w równaniu 1. stopnia) i sprawdzasz, czy $L = P$. | Zawsze bierz liczby ujemne w nawias przy potęgowaniu: $(-3)^2 = 9$, $(-2)^3 = -8$. Licz osobno $L$ i $P$. |
| **2. Rozwiązywanie metodą równoważną** | Opuszczasz nawiasy, pozbywasz się ułamków (mnożąc przez NWW mianowników), rozwiązujesz proporcje i równania z redukującym się $x^2$. | Minus przed nawiasem zmienia wszystkie znaki w środku! Mnożąc przez NWW, pomnóż też wyrazy bez ułamka. |
| **3. Trzy typy równań** | Rozpoznajesz równanie **oznaczone** ($x = a$), **tożsamościowe** ($0 = 0$) i **sprzeczne** ($0 = 5$). | Zniknięcie $x$ to nie błąd – oceń, czy końcowa równość jest prawdziwa (nieskończenie wiele rozwiązań), czy fałszywa (brak rozwiązań). |
| **4. Zadania tekstowe (1 lub 2 niewiadome)** | Układasz równanie z jedną niewiadomą albo dwa proste równania sprowadzane podstawianiem do jednego. | Sprawdź wynik w treści zadania, upewnij się, o co pyta zadanie, i sprawdź sensowność wyniku. |

Przypomnij sobie filary 2–4 na przykładach z poprzednich lekcji: najpierw pytanie, w następnym kroku odpowiedź.

```scene
model: matematyka/rownanie-krok-po-kroku
title: 'Przypomnij i sprawdź'
caption: 'Zanim przejdziesz do następnego kroku, odpowiedz w myślach. Kolejne etapy odsłaniasz przyciskiem „dalej”.'
height: 470
params: { tryb: etapy, rownanie: nawiasy }
controls:
  - id: rownanie
    label: Przykład
    type: choice
    options:
      - { value: nawiasy, label: 'nawiasy' }
      - { value: ulamki, label: 'ułamki' }
      - { value: sprzeczne, label: 'gdy x znika' }
      - { value: bilety, label: 'dwie niewiadome' }
steps:
  - title: 'Przypomnij: minus przed nawiasem'
    text: 'Jak zapiszesz $-(x - 5)$ bez nawiasu? Pomyśl, zanim przejdziesz dalej.'
    state: { rownanie: nawiasy, etap: 0 }
  - title: 'Sprawdź'
    text: '$-(x - 5) = -x + 5$ – minus przed nawiasem zmienia znak **każdego** wyrazu w środku.'
    state: { rownanie: nawiasy, etap: 1 }
  - title: 'Przypomnij: ułamki'
    text: 'Przez jaką liczbę pomnożysz obie strony, żeby zniknęły oba ułamki? Co stanie się z $2$ po prawej?'
    state: { rownanie: ulamki, etap: 0 }
  - title: 'Sprawdź'
    text: '$\text{NWW}(2, 3) = 6$. Mnożymy **każdy** wyraz, także $2$ po prawej: $6 \cdot 2 = 12$.'
    state: { rownanie: ulamki, etap: 1 }
  - title: 'Przypomnij: gdy x znika'
    text: 'Z $2x + 6 = 2x + 11$ odejmujemy $2x$. Co zostanie i ile rozwiązań ma to równanie?'
    state: { rownanie: sprzeczne, etap: 1 }
  - title: 'Sprawdź'
    text: 'Zostaje $6 = 11$, a potem $0 = 5$ – zdanie fałszywe. Równanie sprzeczne nie ma rozwiązań.'
    state: { rownanie: sprzeczne, etap: 3 }
  - title: 'Przypomnij: podstawianie'
    text: 'Mamy $y = 24 - x$. Jak wstawisz to wyrażenie do równania $28x + 20y = 512$?'
    state: { rownanie: bilety, etap: 1 }
  - title: 'Sprawdź'
    text: 'W miejsce $y$ wchodzi całe wyrażenie w nawiasie: $20(24 - x)$, a nie $20 \cdot 24 - x$.'
    state: { rownanie: bilety, etap: 2 }
parts:
  - id: etap
    name: Etap
    text: 'Co robimy w tym kroku.'
  - id: zapis
    name: Zapis
    text: 'Znaki $=$ stoją jeden pod drugim, za kreską – działanie wykonane na obu stronach.'
  - id: ruchy
    name: Dalej i wstecz
    text: 'Przejdź do następnego wiersza albo wróć do poprzedniego.'
```

## Fiszki pojęć i pułapek

```flashcards
title: 'Kluczowe pojęcia i zasady z działu o równaniach'
cards:
  - { front: 'Kiedy liczba spełnia równanie?', back: 'Gdy po podstawieniu jej w miejsce niewiadomej lewa strona jest równa prawej ($L = P$).' }
  - { front: 'Jak najszybciej pozbyć się ułamków z równania?', back: 'Pomnożyć wszystkie wyrazy po obu stronach równania przez NWW mianowników.' }
  - { front: 'Co oznacza wynik $0 = 0$ po uproszczeniu równania?', back: 'Równanie jest tożsamościowe – spełnia je każda liczba (ma nieskończenie wiele rozwiązań).' }
  - { front: 'Co oznacza wynik $0 = 7$ po uproszczeniu równania?', back: 'Równanie jest sprzeczne – nie ma żadnego rozwiązania.' }
  - { front: 'Na czym polega metoda podstawiania dla dwóch równań?', back: 'Wyznacz jedną literę (np. $y$) z prostszego równania i wstaw otrzymane wyrażenie w nawiasie do drugiego równania.' }
  - { front: 'Ile rozwiązań może mieć równanie $x^2 = 25$?', back: 'Dwa rozwiązania: $x = 5$ oraz $x = -5$, ponieważ $(-5)^2 = 25$.' }
```

## Trening przed sprawdzianem

```match
title: 'Dopasuj równanie do jego typu lub rozwiązania'
pairs:
  - { left: '$x^3 = -64$', right: '$x = -4$' }
  - { left: '$5(x - 2) = 5x - 10$', right: 'równanie tożsamościowe' }
  - { left: '$4x + 1 = 4x - 9$', right: 'równanie sprzeczne' }
  - { left: '$\frac{x + 1}{3} = \frac{x - 2}{2}$', right: '$x = 8$' }
  - { left: '$6x + 5 = 3$', right: '$x = -\frac{1}{3}$' }
```

```reveal
title: 'Ćwiczenie 1 – sprawdzanie w równaniu drugiego i trzeciego stopnia'
prompt: 'Sprawdź, czy liczba $x = -3$ spełnia równanie: a) $x^2 + 2x - 3 = 0$, b) $x^3 + 9x = 0$.'
hint: 'Policz najpierw $(-3)^2 = 9$ oraz $(-3)^3 = -27$, a następnie oblicz całą lewą stronę.'
idea: 'Liczbę $-3$ wstawiamy w nawiasie w miejsce każdego $x$ i liczymy lewą stronę: najpierw potęga i mnożenie, potem dodawanie i odejmowanie. W obu równaniach prawa strona to $P = 0$.'
parts:
  - label: 'a) $x^2 + 2x - 3 = 0$'
    steps:
      - eq: 'L = (-3)^2 + 2 \cdot (-3) - 3'
        op: 'Liczymy: $(-3)^2 = 9$ oraz $2 \cdot (-3) = -6$'
        why: 'Kwadrat to liczba razy ona sama: $(-3) \cdot (-3) = 9$ – dwa minusy dają plus. Liczba dodatnia razy ujemna daje wynik ujemny: $2 \cdot (-3) = -6$.'
      - eq: 'L = 9 - 6 - 3 = 0'
        note: 'Prawa strona wynosi $P = 0$. Mamy $L = P$, więc liczba $-3$ **spełnia** równanie.'
    final: '-3 \text{ spełnia równanie}'
  - label: 'b) $x^3 + 9x = 0$'
    steps:
      - eq: 'L = (-3)^3 + 9 \cdot (-3)'
        op: 'Liczymy: $(-3)^3 = -27$ oraz $9 \cdot (-3) = -27$'
        why: '$(-3) \cdot (-3) = 9$, a $9 \cdot (-3) = -27$ – trzeci minus znów zmienia znak. Dlatego nieparzysta potęga liczby ujemnej jest ujemna.'
      - eq: 'L = -27 - 27'
        op: 'Dodajemy dwie liczby ujemne'
        why: 'Od $-27$ idziemy na osi liczbowej o $27$ w lewo – oddalamy się od zera, więc wynik jest ujemny.'
      - eq: 'L = -54'
        note: 'Prawa strona wynosi $P = 0$. Mamy $L \neq P$, więc liczba $-3$ **nie spełnia** równania.'
    final: '-3 \text{ nie spełnia równania}'
result: '**Odpowiedź:** Liczba $x = -3$ **spełnia** równanie z podpunktu a), ale **nie spełnia** równania z podpunktu b).'
```

```reveal
title: 'Ćwiczenie 2 – równanie z ułamkami i nawiasem'
prompt: 'Rozwiąż równanie $\frac{2x - 1}{3} - \frac{x + 2}{2} = 1$.'
hint: 'Pomnóż obie strony równania przez $\text{NWW}(3, 2) = 6$, pamiętając o nawiasach i o prawej stronie.'
idea: 'Najpierw pozbywamy się ułamków: mnożymy obie strony przez $\text{NWW}(3, 2) = 6$ – najmniejszą liczbę, która dzieli się przez oba mianowniki. Dalej to zwykłe równanie: nawiasy, redukcja, waga.'
steps:
  - eq: '\frac{2x - 1}{3} - \frac{x + 2}{2} = 1'
    op: 'Mnożymy obie strony przez $6$ ($\mid \cdot 6$)'
    why: 'Mnożymy **każdy** składnik – oba ułamki i jedynkę po prawej. Jak na wadze: to, co robimy z jedną stroną, robimy z drugą.'
  - eq: '6 \cdot \frac{2x - 1}{3} - 6 \cdot \frac{x + 2}{2} = 6 \cdot 1'
    op: 'Skracamy: $6 : 3 = 2$ oraz $6 : 2 = 3$'
    why: '$6 \cdot \frac{2x - 1}{3}$ to $6$ razy trzecia część licznika, czyli $2$ razy cały licznik. Liczniki bierzemy w nawiasy, bo mnożymy je całe.'
  - eq: '2(2x - 1) - 3(x + 2) = 6'
    op: 'Opuszczamy nawiasy'
    why: '$2$ mnoży każdy wyraz pierwszego nawiasu, a $-3$ – razem z minusem – każdy wyraz drugiego: $-3 \cdot x = -3x$ i $-3 \cdot 2 = -6$.'
  - eq: '4x - 2 - 3x - 6 = 6'
    op: 'Redukujemy wyrazy podobne: $4x - 3x = x$, $-2 - 6 = -8$'
  - eq: 'x - 8 = 6'
    op: 'Dodajemy $8$ do obu stron ($\mid +8$)'
    why: 'Po lewej $-8 + 8 = 0$, więc zostaje samo $x$.'
  - eq: 'x = 14'
    note: 'Sprawdzenie: $L = \frac{27}{3} - \frac{16}{2}$, czyli $9 - 8 = 1 = P$.'
final: 'x = 14'
result: '**Odpowiedź:** Rozwiązaniem równania jest **$x = 14$**.'
```

```reveal
title: 'Ćwiczenie 3 – równanie sprowadzalne do pierwszego stopnia'
prompt: 'Rozwiąż równanie $(x - 3)(x + 5) = x^2 - 7$.'
hint: 'Wymnóż dwa dwumiany po lewej stronie, a następnie odejmij $x^2$ od obu stron.'
idea: 'Wymnażamy nawiasy – każdy wyraz pierwszego przez każdy wyraz drugiego. Gdy po obu stronach stanie to samo $x^2$, odejmujemy je od obu stron i zostaje zwykłe równanie pierwszego stopnia.'
steps:
  - eq: '(x - 3)(x + 5) = x^2 - 7'
    op: 'Wymnażamy nawiasy po lewej stronie'
    why: 'Nawias $(x + 5)$ mnożymy najpierw przez $x$, potem przez $-3$: $x \cdot x = x^2$, $x \cdot 5 = 5x$, $-3 \cdot x = -3x$, $-3 \cdot 5 = -15$.'
  - eq: 'x^2 + 5x - 3x - 15 = x^2 - 7'
    op: 'Redukujemy wyrazy podobne: $5x - 3x = 2x$'
  - eq: 'x^2 + 2x - 15 = x^2 - 7'
    op: 'Odejmujemy $x^2$ od obu stron ($\mid -x^2$)'
    why: 'Po obu stronach stoi taki sam wyraz $x^2$ – zdejmujemy go z obu szalek, równowaga zostaje i zostaje równanie pierwszego stopnia.'
  - eq: '2x - 15 = -7'
    op: 'Dodajemy $15$ do obu stron ($\mid +15$)'
    why: 'Po lewej $-15 + 15 = 0$, zostaje samo $2x$; po prawej $-7 + 15 = 8$.'
  - eq: '2x = 8'
    op: 'Dzielimy obie strony przez $2$ ($\mid :2$)'
  - eq: 'x = 4'
    note: 'Sprawdzenie: dla $x = 4$ lewa strona wynosi $(4 - 3)(4 + 5) = 9$, a prawa $4^2 - 7 = 9$, więc $L = P$.'
final: 'x = 4'
result: '**Odpowiedź:** Rozwiązaniem równania jest **$x = 4$**.'
```

```reveal
title: 'Ćwiczenie 4 – zadanie tekstowe z dwoma równaniami'
prompt: 'Na turniej szachowy zapisano $32$ zawodników. Dziewcząt było o $6$ mniej niż chłopców. Ilu chłopców i ile dziewcząt wzięło udział w turnieju?'
hint: 'Zapisz dwa równania: $c + d = 32$ oraz $d = c - 6$, a potem podstaw drugie do pierwszego.'
idea: 'Oznaczamy: $c$ – liczba chłopców, $d$ – liczba dziewcząt. Z treści mamy dwa równania. Wstawiamy drugie do pierwszego (zamiast $d$ piszemy $c - 6$) i zostaje jedno równanie z jedną niewiadomą.'
steps:
  - eq: 'c + d = 32 \qquad \text{oraz} \qquad d = c - 6'
    op: 'Podstawiamy $c - 6$ w miejsce $d$'
    why: '$d$ i $c - 6$ to ta sama liczba – liczba dziewcząt – więc w pierwszym równaniu możemy jedno zastąpić drugim.'
  - eq: 'c + (c - 6) = 32'
    op: 'Opuszczamy nawias i łączymy wyrazy z $c$'
    why: 'Przed nawiasem stoi plus, więc znaki w nawiasie się nie zmieniają; $c + c = 2c$.'
  - eq: '2c - 6 = 32'
    op: 'Dodajemy $6$ do obu stron ($\mid +6$)'
    why: 'Po lewej $-6 + 6 = 0$ – zostaje samo $2c$.'
  - eq: '2c = 38'
    op: 'Dzielimy obie strony przez $2$ ($\mid :2$)'
    why: 'Podwojona liczba chłopców to $38$, więc sama liczba chłopców to połowa.'
  - eq: 'c = 19'
    op: 'Wracamy do równania $d = c - 6$'
    why: 'Zadanie pyta też o dziewczęta – ich liczbę daje drugie równanie.'
  - eq: 'd = 19 - 6 = 13'
    note: 'Sprawdzenie: $19 + 13 = 32$ zawodników, a różnica wynosi $19 - 13 = 6$.'
final: 'c = 19, \qquad d = 13'
result: '**Odpowiedź:** W turnieju wzięło udział **$19$ chłopców** i **$13$ dziewcząt**.'
```

## Sprawdź się

```quiz
title: 'Test powtórkowy z równań'
questions:
  - question: 'Która z podanych liczb spełnia równanie $x^2 - 4x = 5$?'
    options:
      - text: '$-1$'
        correct: true
      - text: '$1$'
        feedback: 'Dla $x = 1$: $1^2 - 4 \cdot 1 = -3 \neq 5$.'
      - text: '$-5$'
        feedback: 'Dla $x = -5$: $(-5)^2 - 4 \cdot (-5) = 25 + 20 = 45 \neq 5$.'
      - text: '$2$'
    explanation: |
      Podstawiamy $x = -1$ do lewej strony (pamiętając o nawiasie wokół liczby ujemnej):

      $$
      L = (-1)^2 - 4 \cdot (-1)
      $$

      $$
      L = 1 + 4 = 5
      $$

      Ponieważ $P = 5$, mamy $L = P$. (Drugim rozwiązaniem tego równania jest $x = 5$.)
  - question: 'Czy liczba $x = -0{,}5$ spełnia równanie $6x + 4 = 2x + 2$?'
    options:
      - text: 'Tak, bo $L = 1$ i $P = 1$'
        correct: true
      - text: 'Nie, bo $L = 7$, a $P = 1$'
        feedback: 'Pamiętaj o minusie: $6 \cdot (-0{,}5) = -3$, a $-3 + 4 = 1$.'
      - text: 'Nie, bo $L = 1$, a $P = 3$'
        feedback: '$2 \cdot (-0{,}5) = -1$, a $-1 + 2 = 1$.'
      - text: 'Tak, bo $L = -1$ i $P = -1$'
    explanation: |
      Dla $x = -0{,}5$ obliczamy osobno lewą i prawą stronę:

      $$
      L = 6 \cdot (-0{,}5) + 4 = -3 + 4
      $$

      $$
      L = 1
      $$

      $$
      P = 2 \cdot (-0{,}5) + 2 = -1 + 2
      $$

      $$
      P = 1
      $$

      Otrzymaliśmy $L = P$, więc liczba spełnia równanie.
  - question: 'Rozwiązaniem równania $3(x - 4) = 5x - 2$ jest:'
    options:
      - text: '$x = -5$'
        correct: true
      - text: '$x = 5$'
        feedback: 'Sprawdź $x = 5$: $L = 3 \cdot 1 = 3$, a $P = 25 - 2 = 23$.'
      - text: '$x = -7$'
      - text: '$x = 7$'
    explanation: |
      Opuszczamy nawias po lewej stronie:

      $$
      3x - 12 = 5x - 2
      $$

      Odejmujemy $3x$ oraz dodajemy $2$ do obu stron:

      $$
      -10 = 2x
      $$

      Dzielimy obie strony przez $2$:

      $$
      x = -5
      $$
  - question: 'Które z poniższych równań jest równaniem sprzecznym?'
    options:
      - text: '$2(x + 4) = 2x + 5$'
        correct: true
      - text: '$2(x + 4) = 2x + 8$'
        feedback: 'Tu dostajemy $8 = 8$ – to równanie tożsamościowe (nieskończenie wiele rozwiązań).'
      - text: '$2(x + 4) = 8$'
        feedback: 'Tu mamy jedno konkretne rozwiązanie: $x = 0$.'
      - text: '$2x = 0$'
        feedback: 'To równanie oznaczone z rozwiązaniem $x = 0$.'
    explanation: |
      Opuszczamy nawias w równaniu $2(x + 4) = 2x + 5$:

      $$
      2x + 8 = 2x + 5
      $$

      Odejmujemy $2x$ od obu stron:

      $$
      8 = 5
      $$

      Otrzymaliśmy zdanie fałszywe (sprzeczność), więc równanie nie ma żadnego rozwiązania.
  - question: 'Prostokąt ma obwód $40\ \text{cm}$, a jeden jego bok jest $3$ razy dłuższy od drugiego. Ile wynosi pole tego prostokąta?'
    options:
      - text: '$75\ \text{cm}^2$'
        correct: true
      - text: '$5\ \text{cm}^2$'
        feedback: '$5\ \text{cm}$ to długość krótszego boku, a nie pole!'
      - text: '$15\ \text{cm}^2$'
      - text: '$100\ \text{cm}^2$'
    explanation: |
      Oznaczamy boki prostokąta jako $x$ i $3x$. Układamy równanie z obwodu:

      $$
      2(x + 3x) = 40
      $$

      $$
      8x = 40
      $$

      $$
      x = 5\ \text{cm}
      $$

      Drugi bok ma długość $3 \cdot 5 = 15\ \text{cm}$, więc pole prostokąta wynosi:

      $$
      P = 5 \cdot 15 = 75\ \text{cm}^2
      $$
  - question: 'Za $12$ biletów (normalne po $15\ \text{zł}$ i ulgowe po $10\ \text{zł}$) zapłacono $145\ \text{zł}$. Ile było biletów normalnych?'
    options:
      - text: '$5$'
        correct: true
      - text: '$7$'
        feedback: '$7$ to liczba biletów ulgowych! Sprawdź: $7 \cdot 15 + 5 \cdot 10 = 155\ \text{zł} \neq 145\ \text{zł}$.'
      - text: '$6$'
      - text: '$4$'
    explanation: |
      Oznaczamy: $x$ – liczba biletów normalnych, $y$ – liczba biletów ulgowych. Z treści zadania mamy $x + y = 12$ (czyli $y = 12 - x$) oraz $15x + 10y = 145$.

      Podstawiamy $y = 12 - x$ do drugiego równania:

      $$
      15x + 10(12 - x) = 145
      $$

      $$
      15x + 120 - 10x = 145
      $$

      $$
      5x = 25
      $$

      $$
      x = 5
      $$
```

## Podsumowanie

- Zanim oddasz pracę na sprawdzianie, **podstaw wynik do pierwotnego równania** – ta minuta potrafi uratować pełną liczbę punktów!
- Najczęstsze pułapki do zapamiętania: nawias przy ujemnej liczbie w potędze, minus przed nawiasem oraz mnożenie wszystkich składników (także bez ułamków) przez NWW mianowników.
- W zadaniach tekstowych zawsze przeczytaj ostatnie zdanie treści jeszcze raz – upewnij się, czy masz podać samą wartość $x$, czy np. cenę drugiego przedmiotu albo pole figury.
- Jeśli czujesz się pewnie w powyższych ćwiczeniach, przejdź do sprawdzianu z tego rozdziału!
