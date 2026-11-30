---
title: Dodawanie i odejmowanie ułamków o jednakowych mianownikach
requirements: ["kl4-6.1.27"]
minutes: 45
status: szkic
goals:
  - dodasz i odejmiesz ułamki o jednakowych mianownikach,
  - wyjaśnisz, dlaczego podczas dodawania i odejmowania mianownik się nie zmienia,
  - odejmiesz ułamek właściwy od jedności oraz wyłączysz całości i skrócisz wynik.
keywords: [dodawanie ułamków, odejmowanie ułamków, jednakowe mianowniki, odejmowanie od całości]
---

## Dwie ósme i trzy ósme – jak jabłka w koszyku

Filip otworzył tabliczkę czekolady podzieloną na **8 równych** pasków. Po obiedzie zjadł **2** paski ($\frac{2}{8}$ tabliczki), a po treningu jeszcze **3** paski ($\frac{3}{8}$ tabliczki). Jaką część czekolady zjadł łącznie?

Zauważ, jak prosto to policzyć, gdy wypowiesz nazwy części na głos!

```scene
model: matematyka/paski-ulamkow
title: Dosuwamy kawałki na pasek
caption: Przełącznik „Dosuń” przesuwa kreskowane kawałki na pasek. Suwakami zmienisz, ile kawałków jest na pasku i ile dokładamy.
height: 440
params: { tryb: dodaj, d: 8, dzialanie: "+" }
controls:
  - { id: a, label: Na pasku, type: slider, min: 0, max: 8, value: 2 }
  - { id: b, label: Dokładamy, type: slider, min: 0, max: 8, value: 3 }
  - { id: ruch, label: Dosuń, type: toggle, value: false }
steps:
  - title: Dwie ósme
    text: 'Pasek to cała tabliczka podzielona na **8** pasków. Po obiedzie Filip zjadł **2**: $\frac{2}{8}$.'
    state: { a: 2, b: 3, ruch: false }
    focus: pierwszy
  - title: Trzy ósme czekają
    text: 'Po treningu zjadł jeszcze **3** paski – kreskowane kawałki na dole to $\frac{3}{8}$.'
    state: { a: 2, b: 3, ruch: false }
    focus: dokladane
  - title: Dosuwamy
    text: 'Kawałki dosuwają się na pasek. Są **tej samej wielkości** – to wciąż ósme części, tylko jest ich więcej: 5.'
    state: { a: 2, b: 3, ruch: true }
  - title: Mianownik bez zmian
    text: '$\frac{2}{8} + \frac{3}{8} = \frac{2 + 3}{8} = \frac{5}{8}$ – dodajemy liczniki, a nazwa kawałka (ósme) zostaje.'
    state: { a: 2, b: 3, ruch: true }
    focus: zapis
  - title: Dwie połówki
    text: 'Pasek z 2 części: $\frac{1}{2} + \frac{1}{2} = \frac{2}{2} = 1$ – cały pasek, a nie $\frac{2}{4}$!'
    state: { d: 2, a: 1, b: 1, ruch: true }
parts:
  - id: pierwszy
    name: Pierwszy ułamek
    text: 'Kawałki, które już leżą na pasku.'
  - id: dokladane
    name: Dokładane kawałki
    text: 'Mają tę samą wielkość co kawałki na pasku – dlatego mianownik się nie zmienia.'
  - id: zapis
    name: Zapis dodawania
    text: 'Dodajemy **liczniki**, mianownik przepisujemy.'
```

```steps
title: Dlaczego mianownik zostaje bez zmian?
steps:
  - icon: 🍎
    text: 'Ile to jest **2 jabłka + 3 jabłka**? Oczywiście **5 jabłek**. Nazwa „jabłka” się nie zmienia – zmienia się tylko ich liczba.'
  - icon: 🍫
    text: 'Tak samo działa ułamek! Mianownik **8** to nazwa (wielkość) kawałka: **ósma część** tabliczki.'
  - text: 'Dodajemy **2 ósme** i **3 ósme**: razem dostajemy **5 ósmych**.'
  - text: 'Dodajemy liczniki ($\frac{2}{8} + \frac{3}{8} = \frac{2 + 3}{8}$), więc otrzymujemy wynik $\frac{5}{8}$.'
  - title: Wniosek
    text: 'Gdy mianowniki są jednakowe, **dodajemy tylko liczniki**, a **mianownik przepisujemy bez zmian**!'
done: To proste!
```

Sprawdź to w laboratorium na pasku czekolady!

```fraction
title: Laboratorium – dodaj 2/8 i 3/8
task: 'Zamaluj najpierw 2 części paska, a potem jeszcze 3 części. Ile wynosi suma $\frac{2}{8} + \frac{3}{8}$?'
denominator: 8
shape: bar
lockDenominator: true
target:
  numerator: 5
  denominator: 8
```

```callout
kind: uwaga
title: Dlaczego NIE wolno dodawać mianowników?
text: 'Pomyśl o dwóch połówkach jabłka: $\frac{1}{2} + \frac{1}{2}$ to oczywiście **całe jabłko**, czyli $\frac{2}{2} = 1$. Gdyby ktoś dodał też mianowniki, dostałby $\frac{2}{4}$, czyli… znowu tylko połowę! Dwie połówki nie mogą dawać jednej połówki. Dlatego mianowników nigdy nie dodajemy ani nie odejmujemy.'
```

## Odejmowanie ułamków i odejmowanie od jedności

Odejmowanie działa dokładnie tak samo jak dodawanie: skoro $7$ jabłek minus $4$ jabłka to $3$ jabłka, to **$7$ dziewiątych minus $4$ dziewiąte** daje **$3$ dziewiąte**!

```derivation
title: 'Odejmowanie ułamków $\frac{7}{9} - \frac{4}{9}$ krok po kroku'
steps:
  - label: 'Krok 1 – Zapisujemy działanie'
    eq: '\frac{7}{9} - \frac{4}{9}'
    op: 'Odejmujemy liczniki, a mianownik $9$ przepisujemy bez zmian'
    why: 'Mianownik określa wielkość części (dziewiąte), więc podczas odejmowania nie zmienia się.'
  - label: 'Krok 2 – Odejmowanie w liczniku'
    eq: '\frac{7 - 4}{9} = \frac{3}{9}'
    op: 'Skracamy otrzymany ułamek przez $3$'
    why: 'Zarówno $3$, jak i $9$ dzielą się przez $3$, dzięki czemu wynik będzie zapisany najprościej.'
  - label: 'Krok 3 – Najprostsza postać'
    eq: '\frac{3}{9} = \frac{1}{3}'
result: 'Wynik odejmowania to **$\frac{1}{3}$** – po skróceniu wygląda czysto i elegancko!'
```

```callout
kind: zapamietaj
title: Reguła dodawania i odejmowania
text: 'Aby dodać lub odjąć ułamki o **jednakowych mianownikach**, dodajemy lub odejmujemy ich **liczniki**, a **mianownik przepisujemy** bez zmian. Jeśli wynik można skrócić albo wyłączyć z niego całości – zawsze to robimy!'
```

A co zrobić, gdy odejmujemy ułamek od **całej jedności**, na przykład $1 - \frac{3}{7}$? Albo gdy w dodawaniu przekroczymy jedność, na przykład $\frac{5}{6} + \frac{4}{6}$? Odsłoń kolejne kroki!

```scene
model: matematyka/paski-ulamkow
title: Od całości i przez całość
caption: Wybierz działanie i przełącz „Dosuń / zabierz”. Gdy kawałki nie mieszczą się na pasku, przechodzą na następny – to kolejna całość.
height: 440
params: { tryb: dodaj, d: 7, dzialanie: "−", a: 7, b: 3 }
controls:
  - id: dzialanie
    label: Działanie
    type: choice
    options: [{ value: "+", label: dodawanie }, { value: "−", label: odejmowanie }]
  - { id: a, label: Na pasku, type: slider, min: 0, max: 9, value: 7 }
  - { id: b, label: Dokładamy / zabieramy, type: slider, min: 0, max: 9, value: 3 }
  - { id: ruch, label: Dosuń / zabierz, type: toggle, value: false }
steps:
  - title: Cała jedność
    text: 'Cały pasek pocięty na **7** kawałków, wszystkie zamalowane: $1 = \frac{7}{7}$.'
    state: { d: 7, dzialanie: "−", a: 7, b: 3, ruch: false }
  - title: Zabieramy trzy siódme
    text: 'Trzy kawałki zjeżdżają z paska. Zostały 4: $1 - \frac{3}{7} = \frac{7}{7} - \frac{3}{7} = \frac{4}{7}$.'
    state: { d: 7, dzialanie: "−", a: 7, b: 3, ruch: true }
    focus: zapis
  - title: Pięć szóstych i cztery szóste
    text: 'Na pasku z 6 kawałków jest $\frac{5}{6}$, dokładamy $\frac{4}{6}$. Zmieszczą się?'
    state: { d: 6, dzialanie: "+", a: 5, b: 4, ruch: false }
  - title: Przez całość
    text: 'Jeden kawałek domyka pasek – mamy **1 całość**. Pozostałe 3 przechodzą na następny pasek: $\frac{9}{6} = 1\frac{3}{6} = 1\frac{1}{2}$.'
    state: { d: 6, dzialanie: "+", a: 5, b: 4, ruch: true }
    focus: druga-calosc
  - title: Twoja kolej
    text: 'Ustaw $\frac{7}{9} - \frac{4}{9}$ i zabierz kawałki. Czy wynik da się skrócić?'
    state: { d: 9, dzialanie: "−", a: 7, b: 4, ruch: false }
parts:
  - id: pierwszy
    name: Kawałki na pasku
    text: 'Pierwszy ułamek. Cały zamalowany pasek to $1$.'
  - id: dokladane
    name: Dokładane lub zabrane kawałki
    text: 'Przy dodawaniu dosuwamy je na pasek, przy odejmowaniu zjeżdżają z paska.'
  - id: druga-calosc
    name: Następna całość
    text: 'Gdy pierwszy pasek jest pełny, kolejne kawałki trafiają na **drugą całość** – wynik jest większy od $1$.'
  - id: zapis
    name: Zapis
    text: 'Działamy na licznikach, mianownik zostaje. Na końcu wyłączamy całości i skracamy.'
```

```steps
title: Jedność w przebraniu i wynik większy od 1
steps:
  - icon: 🍕
    text: 'Mamy policzyć $1 - \frac{3}{7}$. Całą jedność zamieniamy na ułamek o tym samym mianowniku: $1 = \frac{7}{7}$.'
  - text: 'Teraz mianowniki są jednakowe, więc odejmujemy liczniki: $\frac{7}{7} - \frac{3}{7} = \frac{4}{7}$.'
  - icon: ✨
    text: 'A teraz dodawanie: $\frac{5}{6} + \frac{4}{6} = \frac{9}{6}$. Otrzymaliśmy ułamek niewłaściwy!'
  - text: 'Wyłączamy całości: $\frac{9}{6} = 1\frac{3}{6}$, a na koniec skracamy część ułamkową przez 3: $1\frac{3}{6} = 1\frac{1}{2}$.'
done: Jasne!
```

Przećwicz oba przypadki interaktywnie – najpierw odejmowanie od jedności na kole, a potem dodawanie z wyjściem za jedynkę na osi liczbowej!

```fraction
title: Laboratorium – odejmowanie od całej pizzy
task: 'Cała pizza ma 6 kawałków ($1 = \frac{6}{6}$). Hania i Kacper zjedli $\frac{2}{6}$ pizzy. Zamaluj, ile pizzy zostało ($1 - \frac{2}{6}$).'
denominator: 6
shape: circle
lockDenominator: true
target:
  numerator: 4
  denominator: 6
```

```numberline
title: Oś liczbowa – dodawanie za jedynkę
task: 'Zacznij od $\frac{2}{5}$ i zrób jeszcze 4 skoki po $\frac{1}{5}$ w prawo. Zaznacz wynik dodawania $\frac{2}{5} + \frac{4}{5}$.'
min: 0
max: 2
subdivisions: 5
target: 1.2
tolerance: 0.01
```

Jeśli punkt zatrzymał się na $1\frac{1}{5}$ – brawo! Dodanie liczników daje $\frac{2}{5} + \frac{4}{5} = \frac{6}{5}$, a po wyłączeniu całości otrzymujemy $1\frac{1}{5}$.

## Przykłady w skrócie

| działanie | obliczenie | najprostszy wynik |
|---|---|---|
| $\frac{3}{10} + \frac{5}{10}$ | $\frac{8}{10}$ | $\frac{4}{5}$ (po skróceniu przez 2) |
| $\frac{7}{8} + \frac{5}{8}$ | $\frac{12}{8} = 1\frac{4}{8}$ | $1\frac{1}{2}$ (wyłączyliśmy całości i skróciliśmy) |
| $\frac{11}{12} - \frac{5}{12}$ | $\frac{6}{12}$ | $\frac{1}{2}$ |
| $1 - \frac{5}{9}$ | $\frac{9}{9} - \frac{5}{9}$ | $\frac{4}{9}$ |

## Sprawdź się

```quiz
title: Dodawanie i odejmowanie ułamków
questions:
  - question: 'Ile wynosi $\frac{3}{7} + \frac{2}{7}$?'
    options:
      - text: '$\frac{5}{7}$'
        correct: true
      - text: '$\frac{5}{14}$'
        feedback: Mianowników nie dodajemy! 3 siódme + 2 siódme to 5 siódmych.
      - text: '$\frac{6}{7}$'
      - text: '$\frac{1}{7}$'
        feedback: Tu mamy dodawanie, nie odejmowanie.
  - question: 'Oblicz $\frac{5}{8} + \frac{7}{8}$ i zapisz wynik najprościej.'
    options:
      - text: '$1\frac{1}{2}$'
        correct: true
      - text: '$\frac{12}{16}$'
        feedback: Pamiętaj, że mianownik 8 zostaje bez zmian!
      - text: '$1\frac{3}{8}$'
        feedback: '$5 + 7 = 12$, a $12 - 8 = 4$, więc zostają $\frac{4}{8} = \frac{1}{2}$.'
      - text: '$2$'
    explanation: |
      Dodajemy liczniki, a mianownik $8$ przepisujemy bez zmian:

      $$
      \frac{5}{8} + \frac{7}{8} = \frac{12}{8}
      $$

      Wyłączamy całość z ułamka niewłaściwego:

      $$
      \frac{12}{8} = 1\frac{4}{8}
      $$

      Na koniec skracamy część ułamkową przez $4$:

      $$
      1\frac{4}{8} = 1\frac{1}{2}
      $$
  - question: 'Ile to jest $1 - \frac{4}{9}$?'
    options:
      - text: '$\frac{5}{9}$'
        correct: true
      - text: '$\frac{3}{9}$'
        feedback: 'Jedynkę zapisujemy jako $\frac{9}{9}$, a $9 - 4 = 5$.'
      - text: '$\frac{5}{8}$'
      - text: '$1\frac{4}{9}$'
        feedback: Tu odejmujemy od 1, więc wynik musi być mniejszy od 1.
  - question: 'Jaką liczbę trzeba wpisać zamiast znaku zapytania, aby $\frac{5}{12} + ? = 1$?'
    options:
      - text: '$\frac{7}{12}$'
        correct: true
      - text: '$\frac{5}{12}$'
        feedback: '$\frac{5}{12} + \frac{5}{12} = \frac{10}{12}$, brakuje jeszcze $\frac{2}{12}$.'
      - text: '$\frac{8}{12}$'
      - text: '$\frac{7}{1}$'
    explanation: 'Jedna całość to $\frac{12}{12}$, a $12 - 5 = 7$, więc brakuje $\frac{7}{12}$.'
  - question: 'Pola przeczytała w piątek $\frac{3}{10}$ książki, a w sobotę $\frac{4}{10}$ tej samej książki. Jaka część książki została jej jeszcze do przeczytania?'
    options:
      - text: '$\frac{3}{10}$'
        correct: true
      - text: '$\frac{7}{10}$'
        feedback: '$\frac{7}{10}$ to część, którą Pola już przeczytała. Pytanie dotyczy tego, co zostało!'
      - text: '$\frac{1}{10}$'
      - text: '$\frac{7}{20}$'
    explanation: |
      Najpierw obliczamy, jaką część książki Pola przeczytała przez dwa dni:

      $$
      \frac{3}{10} + \frac{4}{10} = \frac{7}{10}
      $$

      Cała książka to $1 = \frac{10}{10}$, więc do końca zostało:

      $$
      \frac{10}{10} - \frac{7}{10} = \frac{3}{10}
      $$
```

```reveal
title: Zadanie 1 – oblicz i zapisz najprościej
prompt: |
  Oblicz, wyłącz całości i skróć wynik, jeśli to możliwe:  
  a) $\frac{4}{9} + \frac{2}{9}$  
  b) $\frac{7}{10} + \frac{9}{10}$  
  c) $\frac{11}{15} - \frac{6}{15}$  
  d) $1 - \frac{5}{12}$
hint: 'Po wykonaniu działania zawsze zapytaj: czy licznik jest większy od mianownika? Czy licznik i mianownik mają wspólny dzielnik?'
steps:
  - label: 'Podpunkt a) – Dodajemy liczniki'
    eq: '\frac{4}{9} + \frac{2}{9} = \frac{6}{9}'
    op: 'Skracamy ułamek przez $3$'
    why: 'Zarówno $6$, jak i $9$ dzielą się przez $3$, więc upraszczamy wynik.'
  - eq: '\frac{6}{9} = \frac{2}{3}'
  - label: 'Podpunkt b) – Dodajemy liczniki'
    eq: '\frac{7}{10} + \frac{9}{10} = \frac{16}{10}'
    op: 'Wyłączamy $1$ całość z ułamka niewłaściwego'
    why: 'W szesnastu dziesiątych mieści się jedna całość ($\frac{10}{10}$) i zostają $\frac{6}{10}$.'
  - eq: '\frac{16}{10} = 1\frac{6}{10}'
    op: 'Skracamy część ułamkową przez $2$'
    why: 'Liczby $6$ i $10$ są parzyste, więc dzielimy licznik i mianownik przez $2$.'
  - eq: '1\frac{6}{10} = 1\frac{3}{5}'
  - label: 'Podpunkt c) – Odejmujemy liczniki'
    eq: '\frac{11}{15} - \frac{6}{15} = \frac{5}{15}'
    op: 'Skracamy ułamek przez $5$'
    why: 'Zarówno $5$, jak i $15$ dzielą się przez $5$.'
  - eq: '\frac{5}{15} = \frac{1}{3}'
  - label: 'Podpunkt d) – Zamieniamy jedność na $\frac{12}{12}$'
    eq: '1 = \frac{12}{12}'
    op: 'Odejmujemy $\frac{5}{12}$ od $\frac{12}{12}$'
    why: 'Mamy ten sam mianownik $12$, więc wystarczy odjąć liczniki ($12 - 5$).'
  - eq: '\frac{12}{12} - \frac{5}{12} = \frac{7}{12}'
result: 'Najprostsze wyniki: a) **$\frac{2}{3}$**, b) **$1\frac{3}{5}$**, c) **$\frac{1}{3}$**, d) **$\frac{7}{12}$**.'
```

```reveal
title: Zadanie 2 – dzbanek lemoniady
prompt: 'W dzbanku była pełna porcja lemoniady. Hania wlała do swojej szklanki $\frac{2}{9}$ dzbanka, Filip $\frac{3}{9}$, a Kacper $\frac{1}{9}$. Jaka część lemoniady została jeszcze w dzbanku? Zapisz wynik w postaci nieskracalnej.'
hint: 'Najpierw dodaj części wypite przez całą trójkę, a potem odejmij tę sumę od $1 = \frac{9}{9}$.'
steps:
  - label: 'Krok 1 – Ile lemoniady wypili razem?'
    eq: '\frac{2}{9} + \frac{3}{9} + \frac{1}{9} = \frac{6}{9}'
    op: 'Zapisujemy cały dzbanek jako $\frac{9}{9}$ i odejmujemy wypitą część'
    why: 'Pełny dzbanek to jedna całość, czyli dziewięć dziewiątych.'
  - label: 'Krok 2 – Ile zostało w dzbanku?'
    eq: '\frac{9}{9} - \frac{6}{9} = \frac{3}{9}'
    op: 'Skracamy ułamek przez $3$'
    why: 'Zadanie prosi o postać nieskracalną, a $3$ i $9$ dzielą się przez $3$.'
  - label: 'Krok 3 – Postać nieskracalna'
    eq: '\frac{3}{9} = \frac{1}{3}'
result: 'W dzbanku została dokładnie **$\frac{1}{3}$** lemoniady.'
```

```reveal
title: Zadanie 3 – znajdź błąd
prompt: 'Antek obliczył $\frac{3}{5} + \frac{4}{5} = \frac{7}{10}$ i ucieszył się, że ułamek jest nieskracalny. Jak najprościej wyjaśnić Antkowi, że jego wynik na pewno nie może być poprawny?'
hint: 'Porównaj oba składniki i wynik Antka z liczbą $\frac{1}{2}$ albo z $1$!'
steps:
  - label: 'Krok 1 – Szybkie oszacowanie pokazuje błąd'
    text: 'Oba ułamki $\frac{3}{5}$ i $\frac{4}{5}$ są większe niż połowa ($\frac{1}{2}$), więc ich suma musi być **większa od $1$**! Tymczasem $\frac{7}{10}$ jest mniejsze od $1$, bo Antek błędnie dodał mianowniki.'
    op: 'Liczymy poprawnie: dodajemy tylko liczniki, a mianownik $5$ przepisujemy'
    why: 'Dodajemy piąte części do piątych części, więc nazwa kawałka (mianownik) się nie zmienia.'
  - label: 'Krok 2 – Poprawne dodawanie'
    eq: '\frac{3}{5} + \frac{4}{5} = \frac{7}{5}'
    op: 'Wyłączamy całość z ułamka niewłaściwego'
    why: 'Pięć piątych tworzy jedną całość ($\frac{5}{5} = 1$), a ponad całość zostają jeszcze $2$ piąte.'
  - label: 'Krok 3 – Zapis w postaci liczby mieszanej'
    eq: '\frac{7}{5} = 1\frac{2}{5}'
result: 'Wynik Antka ($\frac{7}{10}$) jest mniejszy od $1$, choć suma dwóch ułamków większych od połowy musi przekraczać $1$. Poprawny wynik to **$1\frac{2}{5}$**.'
```

## Podsumowanie

- Ułamki o **jednakowych mianownikach** dodajemy i odejmujemy, wykonując działanie tylko na **licznikach**, a **mianownik zostaje bez zmian**.
- Mianowników nigdy nie dodajemy ani nie odejmujemy – one nazywają wielkość części.
- Odejmując ułamek od jedności, zamieniamy $1$ na ułamek o takim samym mianowniku, np. $1 = \frac{8}{8}$.
- Wynik zawsze porządkujemy: wyłączamy całości i skracamy część ułamkową.
