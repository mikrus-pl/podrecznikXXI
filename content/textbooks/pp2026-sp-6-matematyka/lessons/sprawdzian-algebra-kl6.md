---
title: "Sprawdzian: wyrażenia algebraiczne i równania"
kind: sprawdzian
requirements: ["kl4-6.3.1", "kl4-6.3.2", "kl4-6.3.3", "kl4-6.3.4", "kl4-6.3.5"]
minutes: 45
status: szkic
goals:
  - 'sprawdzisz samodzielnie wszystkie umiejętności z rozdziału „Wyrażenia algebraiczne i równania”,'
  - 'rozwiążesz 8 zadań testowych oraz 3 zadania otwarte z pełnym zapisem obliczeń i sprawdzeniem,'
  - 'ocenisz swój wynik i wskażesz tematy, które warto jeszcze raz przećwiczyć.'
keywords: [sprawdzian, wyrażenia algebraiczne, wartość wyrażenia, wzory, równania, zadania tekstowe, samoocena]
---

## Jak pracować ze sprawdzianem?

Ten próbny sprawdzian pomoże spokojnie przygotować się do szkolnej klasówki z rozdziału **Wyrażenia algebraiczne i równania**.

- Przygotuj czystą kartkę w kratkę i długopis – każde równanie i każdą wartość wyrażenia przelicz na piśmie, nie zgaduj w głowie.
- Zaplanuj około **35–40 minut** samodzielnej pracy bez zaglądania do notatek.
- Najpierw rozwiąż **8 pytań w Części I** (1 punkt za każde pytanie, łącznie 8 punktów), a potem **3 zadania otwarte w Części II** (łącznie 10 punktów). Dopiero na końcu odsłoń wzorcowe rozwiązania i policz swoje punkty!

## Część I – test (8 zadań)

Wybierz poprawną odpowiedź. Zwróć uwagę, że w **zadaniu 8** należy zaznaczyć więcej niż jedną odpowiedź!

```quiz
title: 'Sprawdzian z algebry – część testowa (8 zadań)'
questions:
  - question: 'Zadanie 1. Które wyrażenie oznacza liczbę o $7$ mniejszą od czterokrotności liczby $m$?'
    options:
      - text: '$4m - 7$'
        correct: true
      - text: '$7 - 4m$'
        feedback: 'Zapis $7 - 4m$ oznacza liczbę o $4m$ mniejszą od $7$. Kolejność w odejmowaniu ma znaczenie!'
      - text: '$4(m - 7)$'
        feedback: 'Nawias oznacza czterokrotność różnicy $m - 7$, czyli najpierw odejmowanie, a potem mnożenie.'
      - text: '$\frac{m}{4} - 7$'
        feedback: 'Czterokrotność to mnożenie przez $4$, nie dzielenie.'
    explanation: 'Czterokrotność liczby $m$ to $4m$, a liczba o $7$ mniejsza to $4m - 7$.'
  - question: 'Zadanie 2. Miesięczny koszt zajęć dodatkowych opisuje wzór $K = 15n + 20$, gdzie $n$ to liczba zajęć w miesiącu. Co oznacza ten wzór?'
    options:
      - text: 'Opłata stała wynosi $20\ \text{zł}$, a za każde zajęcia płaci się $15\ \text{zł}$.'
        correct: true
      - text: 'Opłata stała wynosi $15\ \text{zł}$, a za każde zajęcia płaci się $20\ \text{zł}$.'
        feedback: 'Przez liczbę zajęć $n$ mnożona jest liczba $15$, nie $20$.'
      - text: 'Za wszystkie zajęcia w miesiącu płaci się zawsze $35\ \text{zł}$.'
        feedback: 'Składnik $15n$ rośnie wraz z liczbą zajęć $n$ – nie można zsumować $15 + 20$.'
      - text: 'Każde zajęcia kosztują $35\ \text{zł}$.'
        feedback: 'Tylko $15\ \text{zł}$ mnożymy przez $n$; $20\ \text{zł}$ płaci się raz w miesiącu.'
    explanation: 'Wyraz $15n$ to koszt $n$ zajęć po $15\ \text{zł}$, a $+20$ to opłata stała.'
  - question: 'Zadanie 3. Jaka jest wartość wyrażenia $3x - 8$ dla $x = -2$?'
    options:
      - text: '$-14$'
        correct: true
      - text: '$-2$'
        feedback: 'Policz uważnie: $3 \cdot (-2) = -6$, a $-6 - 8 = -14$ (cofamy się jeszcze o $8$ w lewo na osi!).'
      - text: '$14$'
        feedback: 'Uwaga na znak: iloczyn $3 \cdot (-2)$ jest ujemny.'
      - text: '$-40$'
        feedback: 'Pamiętaj o ukrytym znaku mnożenia: $3x$ to $3 \cdot (-2)$, nie $-32$!'
    explanation: |
      Najpierw wykonujemy mnożenie, a potem odejmowanie:

      $$
      3 \cdot (-2) - 8 = -6 - 8
      $$

      Cofamy się na osi o $8$ w lewo od $-6$:

      $$
      -6 - 8 = -14
      $$
  - question: 'Zadanie 4. Ile wynosi wartość wyrażenia $\frac{a}{2} + 4{,}5$ dla $a = 7$?'
    options:
      - text: '$8$'
        correct: true
      - text: '$7{,}5$'
        feedback: 'Połowa z $7$ to $3{,}5$, a $3{,}5 + 4{,}5 = 8$.'
      - text: '$5{,}75$'
        feedback: 'Kreska ułamkowa obejmuje tylko literę $a$, nie dodatek $4{,}5$.'
      - text: '$18{,}5$'
        feedback: 'Zapis $\frac{a}{2}$ oznacza dzielenie przez $2$, a nie mnożenie przez $2$.'
    explanation: |
      Podstawiamy $a = 7$ i obliczamy najpierw ułamek:

      $$
      \frac{7}{2} + 4{,}5 = 3{,}5 + 4{,}5
      $$

      Dodajemy obie liczby:

      $$
      3{,}5 + 4{,}5 = 8
      $$
  - question: 'Zadanie 5. Koszt przejazdu taksówką (w złotych) wyraża wzór $K = 9 + 3{,}5s$, gdzie $s$ to długość trasy w kilometrach. Ile trzeba zapłacić za trasę o długości $6\ \text{km}$?'
    options:
      - text: '$30\ \text{zł}$'
        correct: true
      - text: '$75\ \text{zł}$'
        feedback: 'Najpierw mnożymy $3{,}5 \cdot 6 = 21$, a dopiero potem dodajemy $9$ – nie wolno najpierw dodać $9 + 3{,}5$!'
      - text: '$21\ \text{zł}$'
        feedback: '$21\ \text{zł}$ to tylko koszt kilometrów – pamiętaj o doliczeniu $9\ \text{zł}$ opłaty początkowej.'
      - text: '$27\ \text{zł}$'
        feedback: 'Sprawdź mnożenie: $3 \cdot 6 = 18$ oraz $0{,}5 \cdot 6 = 3$, razem $18 + 3 = 21$.'
    explanation: |
      Podstawiamy $s = 6$ i najpierw wykonujemy mnożenie:

      $$
      K = 9 + 3{,}5 \cdot 6 = 9 + 21
      $$

      Dodajemy opłatę początkową:

      $$
      K = 30\ \text{zł}
      $$
  - question: 'Zadanie 6. Rozwiązaniem równania $4x - 9 = 23$ jest:'
    options:
      - text: '$x = 8$'
        correct: true
      - text: '$x = 3{,}5$'
        feedback: 'Aby usunąć $-9$, dodaj $9$ do obu stron: $23 + 9 = 32$.'
      - text: '$x = 32$'
        feedback: 'Po dodaniu $9$ otrzymujemy $4x = 32$ – podziel jeszcze obie strony przez $4$.'
      - text: '$x = 7$'
        feedback: 'Sprawdzenie: $4 \cdot 7 - 9 = 19 \neq 23$.'
    explanation: |
      Dodajemy $9$ do obu stron równania:

      $$
      4x = 32
      $$

      Dzielimy obie strony przez $4$:

      $$
      x = 8
      $$

      Sprawdzenie: $4 \cdot 8 - 9 = 23$.
  - question: 'Zadanie 7. Jaka liczba spełnia równanie $\frac{x}{5} + 4 = 10$?'
    options:
      - text: '$x = 30$'
        correct: true
      - text: '$x = 70$'
        feedback: 'Aby usunąć $+4$, trzeba odjąć $4$ od obu stron ($10 - 4 = 6$), a nie dodać!'
      - text: '$x = 1{,}2$'
        feedback: 'Aby usunąć dzielenie przez $5$, mnożymy obie strony przez $5$ ($6 \cdot 5 = 30$).'
      - text: '$x = 50$'
        feedback: 'Zapomniano odjąć $4$ od prawej strony.'
    explanation: |
      Odejmujemy $4$ od obu stron równania:

      $$
      \frac{x}{5} = 6
      $$

      Mnożymy obie strony przez $5$:

      $$
      x = 30
      $$

      Sprawdzenie: $\frac{30}{5} + 4 = 6 + 4 = 10$.
  - question: 'Zadanie 8. Zaznacz WSZYSTKIE równania, których rozwiązaniem jest liczba $x = 5$.'
    multiple: true
    options:
      - text: '$3x - 2 = 13$'
        correct: true
      - text: '$2(x + 4) = 18$'
        correct: true
      - text: '$\frac{x}{5} + 3 = 5$'
        feedback: 'Podstaw $x = 5$: $L = \frac{5}{5} + 3 = 4 \neq 5$.'
      - text: '$20 - 3x = 5$'
        correct: true
    explanation: |
      Podstawiamy $x = 5$ do lewej strony każdego równania:

      $$
      3 \cdot 5 - 2 = 13 \quad (\text{tak})
      $$

      $$
      2 \cdot (5 + 4) = 18 \quad (\text{tak})
      $$

      $$
      \frac{5}{5} + 3 = 4 \neq 5 \quad (\text{nie})
      $$

      $$
      20 - 3 \cdot 5 = 5 \quad (\text{tak})
      $$
```

## Część II – zadania otwarte (10 punktów)

Rozwiąż zadania starannie na kartce, zapisując kolejne kroki. Następnie odsłoń odpowiedzi i przyznaj sobie punkty zgodnie ze schematem.

```reveal
title: 'Zadanie otwarte 1 – trzy obliczenia jednego wyrażenia (3 punkty)'
prompt: 'Oblicz wartość wyrażenia $2a - 3b$ dla: a) $a = 5,\ b = 2$; b) $a = -3,\ b = -4$; c) $a = 1{,}5,\ b = \frac{1}{3}$.'
hint: 'W podpunkcie b wstaw obie liczby ujemne w nawiasy. W podpunkcie c skróć trójki w iloczynie $3 \cdot \frac{1}{3}$.'
steps:
  - label: 'Podpunkt a (1 pkt) – Podstawienie a = 5, b = 2'
    eq: '2 \cdot 5 - 3 \cdot 2'
    op: 'Wykonujemy najpierw oba mnożenia'
    why: 'Zgodnie z kolejnością działań mnożenie wykonujemy przed odejmowaniem.'
  - label: 'Podpunkt a – Wynik'
    eq: '10 - 6 = 4'
  - label: 'Podpunkt b (1 pkt) – Podstawienie a = -3, b = -4'
    eq: '2 \cdot (-3) - 3 \cdot (-4)'
    op: 'Obliczamy oba iloczyny, pilnując znaków'
    why: 'Iloczyn liczby dodatniej i ujemnej jest ujemny: $2 \cdot (-3) = -6$ oraz $3 \cdot (-4) = -12$.'
  - eq: '-6 - (-12)'
    op: 'Zamieniamy odejmowanie liczby ujemnej na dodawanie liczby przeciwnej'
    why: 'Odjęcie $-12$ daje taki sam efekt jak dodanie $+12$.'
  - label: 'Podpunkt b – Wynik'
    eq: '-6 + 12 = 6'
  - label: 'Podpunkt c (1 pkt) – Podstawienie a = 1,5 oraz b = 1/3'
    eq: '2 \cdot 1{,}5 - 3 \cdot \frac{1}{3}'
    op: 'Obliczamy $2 \cdot 1{,}5 = 3$ i skracamy trójki w $3 \cdot \frac{1}{3} = 1$'
    why: 'Oba iloczyny dają bardzo proste liczby całkowite.'
  - label: 'Podpunkt c – Wynik'
    eq: '3 - 1 = 2'
result: 'Wartości wyrażenia wynoszą: a) **$4$** (1 pkt), b) **$6$** (1 pkt), c) **$2$** (1 pkt).'
```

```reveal
title: 'Zadanie otwarte 2 – dwa równania ze sprawdzeniem (3 punkty)'
prompt: 'Rozwiąż równania metodą równowagi i dla każdego wykonaj sprawdzenie: a) $5(x - 3) = 35$, b) $\frac{x}{6} - 2 = 3$.'
hint: 'W a zacznij od podzielenia obu stron przez $5$. W b najpierw dodaj $2$ do obu stron.'
steps:
  - label: 'Podpunkt a (1,5 pkt) – Równanie wyjściowe'
    eq: '5(x - 3) = 35'
    op: 'Dzielimy obie strony przez $5$ ($\mid :5$)'
    why: 'Liczba $5$ mnoży cały nawias, a $35$ dzieli się przez $5$ bez reszty.'
  - eq: 'x - 3 = 7'
    op: 'Dodajemy $3$ do obu stron ($\mid +3$)'
    why: 'Usuwamy $-3$, aby po lewej stronie zostało samo $x$.'
  - label: 'Podpunkt a – Rozwiązanie (1 pkt)'
    eq: 'x = 10'
    op: 'Wykonujemy sprawdzenie w równaniu początkowym (0,5 pkt)'
    why: 'Porównujemy lewą stronę z prawą dla $x = 10$.'
  - label: 'Podpunkt a – Sprawdzenie (0,5 pkt)'
    eq: 'L = 5 \cdot (10 - 3)'
    op: 'Obliczamy nawias ($10 - 3 = 7$) i mnożymy przez $5$'
    why: 'Sprawdzamy, czy lewa strona da dokładnie $35$.'
  - eq: 'L = 5 \cdot 7 = 35'
    note: 'Prawa strona wynosi $P = 35$, więc $L = P$.'
  - label: 'Podpunkt b (1,5 pkt) – Równanie wyjściowe'
    eq: '\frac{x}{6} - 2 = 3'
    op: 'Dodajemy $2$ do obu stron ($\mid +2$)'
    why: 'Najpierw pozbywamy się liczby $-2$ stojącej poza ułamkiem.'
  - eq: '\frac{x}{6} = 5'
    op: 'Mnożymy obie strony przez $6$ ($\mid \cdot 6$)'
    why: 'Usuwamy dzielenie przez $6$, aby wyznaczyć samo $x$.'
  - label: 'Podpunkt b – Rozwiązanie (1 pkt)'
    eq: 'x = 30'
    op: 'Wykonujemy sprawdzenie w równaniu początkowym (0,5 pkt)'
    why: 'Wstawiamy $x = 30$ do lewej strony i sprawdzamy, czy wyjdzie $3$.'
  - label: 'Podpunkt b – Sprawdzenie (0,5 pkt)'
    eq: 'L = \frac{30}{6} - 2'
    op: 'Obliczamy iloraz ($\frac{30}{6} = 5$) i odejmujemy $2$'
    why: 'Porównujemy wynik lewej strony z prawą stroną ($P = 3$).'
  - eq: 'L = 5 - 2 = 3'
    note: 'Prawa strona wynosi $P = 3$, więc $L = P$.'
result: 'Rozwiązania: a) **$x = 10$**, b) **$x = 30$** (w każdym podpunkcie: 1 pkt za rozwiązanie, 0,5 pkt za sprawdzenie).'
```

```reveal
title: 'Zadanie otwarte 3 – książki na dwóch półkach (4 punkty)'
prompt: 'W bibliotece szkolnej na dwóch półkach stoi razem $84$ książek. Na dolnej półce stoi o $12$ książek więcej niż na górnej półce. Ułóż odpowiednie równanie, oblicz, ile książek stoi na każdej półce, i sprawdź poprawność odpowiedzi w treści zadania.'
hint: 'Oznacz liczbę książek na górnej półce przez $x$. Wtedy na dolnej półce stoi $x + 12$ książek.'
steps:
  - label: 'Krok 1 – Opis niewiadomej i ułożenie równania (1 pkt)'
    text: 'Niech $x$ oznacza liczbę książek na górnej półce. Wtedy na dolnej półce stoi $x + 12$ książek, a razem jest ich $84$:'
    eq: 'x + (x + 12) = 84'
    op: 'Łączymy $x + x = 2x$'
    why: 'Upraszczamy lewą stronę, aby otrzymać proste równanie dwukrokowe.'
  - label: 'Krok 2 – Rozwiązanie równania (1 pkt)'
    eq: '2x + 12 = 84'
    op: 'Odejmujemy $12$ od obu stron ($\mid -12$)'
    why: 'Oddzielamy wyraz z niewiadomą od liczby $12$.'
  - eq: '2x = 72'
    op: 'Dzielimy obie strony przez $2$ ($\mid :2$)'
    why: 'Wyznaczamy liczbę książek stojących na górnej półce.'
  - eq: 'x = 36'
    op: 'Obliczamy liczbę książek na dolnej półce ($x + 12$)'
    why: 'Treść pyta o liczbę książek na **każdej** z dwóch półek.'
  - label: 'Krok 3 – Druga półka i sprawdzenie w treści (1 pkt)'
    eq: '36 + 12 = 48'
    note: 'Sprawdzenie: $36 + 48 = 84$ (zgadza się suma) oraz $48 - 36 = 12$ (zgadza się różnica). Oba wyniki są dodatnimi liczbami całkowitymi.'
result: '**Odpowiedź (1 pkt):** Na górnej półce stoi **$36$ książek**, a na dolnej półce **$48$ książek**.'
```

## Samoocena – jak poszło?

Zsumuj punkty z Części I (maksymalnie $8\ \text{pkt}$) oraz Części II (maksymalnie $10\ \text{pkt}$). Łącznie do zdobycia jest **$18\ \text{punktów}$**.

| Twój wynik | Ocena gotowości | Co zrobić dalej? |
| :--- | :--- | :--- |
| 16–18 pkt | Znakomicie! | Algebra z klasy VI jest świetnie opanowana – możesz śmiało podchodzić do klasówki. |
| 12–15 pkt | Bardzo dobrze! | Większość umiejętności działa bez zarzutu; przejrzyj tylko zadania z drobnymi pomyłkami. |
| 8–11 pkt | Dobry początek | Wróć do konkretnej lekcji z tabeli poniżej i przerób ponownie przykłady z ramkami „Zapamiętaj”. |
| poniżej 8 pkt | Warto powtórzyć spokojnie | Przejdź jeszcze raz przez mapę w lekcji powtórkowej i rozwiąż po $3$ proste równania dziennie. |

### Co warto powtórzyć?

| Jeśli trudność sprawiło… | Wróć do lekcji | Na co zwrócić uwagę? |
| :--- | :--- | :--- |
| zadanie 1 lub 2 | Po co litery w matematyce? Budujemy wyrażenia algebraiczne | Kolejność w odejmowaniu ($4m - 7$ vs $7 - 4m$) i czytanie wzorów |
| zadanie 3, 4, 5 lub otwarte 1 | Obliczanie wartości wyrażeń i korzystanie ze wzorów | Ukryty znak mnożenia, nawiasy przy liczbach ujemnych i kolejność działań |
| zadanie 6, 7, 8 lub otwarte 2 | Równanie jak waga: jak znaleźć ukrytą liczbę | Operacje odwrotne na obu stronach równania oraz sprawdzenie $L = P$ |
| zadanie otwarte 3 | Zadania tekstowe z równaniami – od treści do odpowiedzi | Podpisanie niewiadomej, połączenie $x + x = 2x$ i weryfikacja w treści |

Brawo za wytrwałą pracę! Każde samodzielnie przeliczone zadanie buduje pewność siebie przed szkolnym sprawdzianem.
