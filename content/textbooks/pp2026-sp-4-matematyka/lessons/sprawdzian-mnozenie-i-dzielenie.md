---
title: 'Sprawdzian: mnożenie i dzielenie'
requirements: ["kl4-6.1.10", "kl4-6.1.11", "kl4-6.1.13", "kl4-6.1.15", "kl4-6.1.36"]
minutes: 45
status: szkic
goals:
  - sprawdzisz samodzielnie wszystkie umiejętności z rozdziału „Mnożenie i dzielenie”,
  - poćwiczysz rozwiązywanie zadań zamkniętych i otwartych w tempie klasówki,
  - ocenisz swoją pracę według punktacji i odkryjesz, co warto jeszcze utrwalić.
keywords: [sprawdzian, mnożenie, dzielenie, dzielenie z resztą, potęgi, kolejność działań]
---

## Jak korzystać ze sprawdzianu

Ten sprawdzian pomoże Ci przekonać się, jak dobrze opanowane są rachunki i zadania z rozdziału „Mnożenie i dzielenie”. Zanim zaczniesz:
1. Przygotuj czystą kartkę w kratkę i długopis (albo ołówek) – rachunki pisemne i kolejność działań najlepiej zapisywać na papierze.
2. Możesz nastawić stoper na **35–40 minut**, jak na prawdziwej lekcji – ale jeśli wolisz pracować spokojnie bez zegarka, to też świetny wybór.
3. W części 1 rozwiąż **8 zadań testowych** (po 1 punkcie za każde – razem **8 punktów**).
4. W części 2 zapisz na kartce pełne rozwiązania **3 zadań otwartych** (po 4 punkty za każde – razem **12 punktów**), a dopiero potem odsłoń wzorcowe odpowiedzi i policz swoje punkty (maksymalnie **20 punktów**).

Powodzenia!

## Część 1. Zadania testowe (8 punktów)

```quiz
title: Sprawdzian – część testowa (8 × 1 pkt)
questions:
  - question: 'Zadanie 1. Ile wynosi iloczyn $46 \cdot 25$?'
    options:
      - text: '1150'
        correct: true
      - text: '1050'
        feedback: 'Sprawdź dodawanie iloczynów częściowych: $46 \cdot 20 = 920$ i $46 \cdot 5 = 230$.'
      - text: '1120'
      - text: '950'
    explanation: |
      Pisemnie rozbijamy $25$ na $20 + 5$ i dodajemy iloczyny częściowe ($46 \cdot 20 = 920$ oraz $46 \cdot 5 = 230$):

      $$
      920 + 230 = 1150
      $$

      Można też zastosować połowienie i podwajanie ($46 : 2 = 23$, $25 \cdot 2 = 50$):

      $$
      23 \cdot 50 = 1150
      $$
  - question: 'Zadanie 2. Ile wynosi iloraz $864 : 6$?'
    options:
      - text: '144'
        correct: true
      - text: '134'
        feedback: 'Sprawdź przez mnożenie: $134 \cdot 6 = 804 \neq 864$.'
      - text: '146'
        feedback: 'Sprawdź cyfrę jedności: $6 \cdot 6 = 36$, a w 864 ostatnią cyfrą jest 4.'
      - text: '124'
    explanation: |
      Rozkładamy $864$ na wygodne części podzielne przez $6$ ($600$, $240$ i $24$):

      $$
      600 : 6 = 100
      $$

      $$
      240 : 6 = 40
      $$

      $$
      24 : 6 = 4
      $$

      Dodajemy wszystkie wyniki:

      $$
      100 + 40 + 4 = 144
      $$

      Sprawdzenie: $144 \cdot 6 = 864$.
  - question: 'Zadanie 3. Ze sznurka o długości 72 cm odcinamy jednakowe kawałki po 8 cm. Ile kawałków otrzymamy i którą interpretację dzielenia tu wykorzystano?'
    options:
      - text: '9 kawałków – dzielenie jako mieszczenie'
        correct: true
      - text: '9 kawałków – dzielenie jako podział na 8 równych części'
        feedback: 'Nie dzielimy sznurka na 8 części, tylko sprawdzamy, ile kawałków po 8 cm zmieści się w 72 cm – to mieszczenie!'
      - text: '8 kawałków – dzielenie jako mieszczenie'
        feedback: 'Sprawdź dzielenie $72 : 8$.'
      - text: '64 kawałki – odejmowanie'
    explanation: 'Sprawdzamy, ile razy odcinek 8 cm mieści się w 72 cm: $72 : 8 = 9$ kawałków (mieszczenie).'
  - question: 'Zadanie 4. Piekarz upiekł 58 bułek i pakuje je do torebek po 6 sztuk. Ile pełnych torebek zapełni i ile bułek mu zostanie?'
    options:
      - text: '9 pełnych torebek i zostaną 4 bułki'
        correct: true
      - text: '10 pełnych torebek i zostaną 2 bułki'
        feedback: 'Na 10 pełnych torebek potrzeba aż 60 bułek, a piekarz ma 58.'
      - text: '9 pełnych torebek i zostaną 2 bułki'
        feedback: '$9 \cdot 6 = 54$, a $58 - 54 = 4$.'
      - text: '8 pełnych torebek i zostanie 10 bułek'
        feedback: 'Z pozostałych 10 bułek da się napełnić jeszcze jedną pełną torebkę! Reszta musi być mniejsza od 6.'
    explanation: '$58 : 6 = 9\text{ r. }4$, bo $9 \cdot 6 + 4 = 58$.'
  - question: 'Zadanie 5. Dziś jest poniedziałek. Jaki dzień tygodnia będzie za 32 dni?'
    options:
      - text: 'piątek'
        correct: true
      - text: 'czwartek'
        feedback: 'Sprawdź resztę z dzielenia $32 : 7$. Ponieważ $4 \cdot 7 = 28$, reszta wynosi 4.'
      - text: 'sobota'
      - text: 'środa'
    explanation: '$32 : 7 = 4\text{ r. }4$. Od poniedziałku 4 dni naprzód: wtorek (1), środa (2), czwartek (3), piątek (4).'
  - question: 'Zadanie 6. Ile wynosi suma $4^2 + 2^3$?'
    options:
      - text: '24'
        correct: true
      - text: '14'
        feedback: 'Uwaga na pułapkę: $4^2$ to $4 \cdot 4$, czyli $16$ (nie $8$), a $2^3$ to $2 \cdot 2 \cdot 2$, czyli $8$ (nie $6$).'
      - text: '22'
        feedback: 'Sprawdź: $2^3$ to $2 \cdot 2 \cdot 2$, czyli $8$, a nie $2 \cdot 3 = 6$.'
      - text: '32'
    explanation: |
      Obliczamy najpierw obie potęgi osobno:

      $$
      4^2 = 16
      $$

      $$
      2^3 = 8
      $$

      Dodajemy wyniki:

      $$
      16 + 8 = 24
      $$
  - question: 'Zadanie 7. Ile wynosi wartość wyrażenia $45 - (3 + 2^2) \cdot 5$?'
    options:
      - text: '10'
        correct: true
      - text: '190'
        feedback: 'Najpierw wykonujemy nawias, potem mnożenie przez 5, a dopiero na końcu odejmowanie od 45.'
      - text: '20'
        feedback: 'Sprawdź wartość w nawiasie: $2^2 = 4$, potem $3 + 4 = 7$, więc $7 \cdot 5 = 35$.'
      - text: '25'
    explanation: |
      Najpierw obliczamy potęgę w nawiasie ($2^2 = 4$) i dodajemy w nawiasie:

      $$
      3 + 4 = 7
      $$

      Następnie wykonujemy mnożenie:

      $$
      7 \cdot 5 = 35
      $$

      Na koniec odejmujemy od $45$:

      $$
      45 - 35 = 10
      $$
  - question: 'Zadanie 8. Zaznacz wszystkie zdania prawdziwe.'
    multiple: true
    options:
      - text: 'Liczba 27 jest sześcianem liczby 3.'
        correct: true
      - text: '$30 : 5 \cdot 2 = 12$'
        correct: true
      - text: 'Liczba 49 jest kwadratem liczby 7.'
        correct: true
      - text: '$18 - 6 + 4 = 8$'
        feedback: 'Odejmowanie i dodawanie wykonujemy od lewej do prawej: najpierw $18 - 6 = 12$, a potem $12 + 4 = 16$.'
```

## Część 2. Zadania otwarte (12 punktów)

Zapisz pełne obliczenia na kartce, a następnie odsłoń rozwiązanie i porównaj każdy krok.

```reveal
title: 'Zadanie 9 (4 pkt) – mnożenie i dzielenie ze sprawdzeniem'
prompt: |
  Oblicz pisemnie lub z zapisem obliczeń pośrednich:  
  a) $348 \cdot 26$  
  b) $756 : 6$ – wykonaj też sprawdzenie mnożeniem.
hint: 'W podpunkcie a) rozbij mnożenie na $348 \cdot 6$ oraz $348 \cdot 20$, a potem dodaj oba wyniki. W podpunkcie b) podziel po kolei setki, dziesiątki i jedności.'
steps:
  - label: 'Podpunkt a) – Mnożenie przez jedności ($6$)'
    eq: '348 \cdot 6 = 2088'
    op: 'Mnożymy $348$ przez dziesiątki ($20$)'
    why: 'Rozbijamy czynnik $26$ na $20 + 6$, aby policzyć dwa prostsze iloczyny częściowe.'
  - label: 'Podpunkt a) – Mnożenie przez dziesiątki ($20$)'
    eq: '348 \cdot 20 = 6960'
    op: 'Dodajemy oba iloczyny częściowe'
    why: 'Suma obu wyników daje pełny iloczyn $348 \cdot 26$.'
  - label: 'Podpunkt a) – Suma'
    eq: '2088 + 6960 = 9048'
  - label: 'Podpunkt b) – Dzielimy pierwsze $600$'
    text: 'Rozkładamy $756$ na wygodne części podzielne przez $6$: $600$, $120$ i $36$.'
    eq: '600 : 6 = 100'
    note: 'Zostaje jeszcze $756 - 600 = 156$.'
    op: 'Dzielimy kolejne $120$ przez $6$'
    why: 'Z pozostałych $156$ łatwo wydzielić $120$, które dzieli się przez $6$ bez reszty.'
  - label: 'Podpunkt b) – Dzielimy $120$'
    eq: '120 : 6 = 20'
    note: 'Zostaje jeszcze $156 - 120 = 36$.'
    op: 'Dzielimy ostatnie $36$ przez $6$'
    why: 'To ostatni kawałek dzielnej $756$.'
  - label: 'Podpunkt b) – Dzielimy $36$'
    eq: '36 : 6 = 6'
    op: 'Dodajemy wszystkie trzy ilorazy częściowe'
    why: 'Suma $100$, $20$ i $6$ daje pełny wynik dzielenia.'
  - label: 'Podpunkt b) – Wynik dzielenia'
    eq: '100 + 20 + 6 = 126'
    op: 'Wykonujemy sprawdzenie mnożeniem'
    why: 'Jeśli iloczyn $126 \cdot 6$ da z powrotem $756$, to dzielenie jest w stu procentach poprawne.'
  - label: 'Podpunkt b) – Sprawdzenie'
    eq: '126 \cdot 6 = 756'
    note: 'Bo $600 + 120 + 36 = 756$ – zgadza się!'
result: 'a) $348 \cdot 26 = \mathbf{9048}$; b) $756 : 6 = \mathbf{126}$ (sprawdzenie: $126 \cdot 6 = 756$).'
answer: '**Punktacja (4 pkt):** 2 pkt za podpunkt a); 1 pkt za poprawny iloraz w b); 1 pkt za sprawdzenie.'
```

```reveal
title: 'Zadanie 10 (4 pkt) – kolejność wykonywania działań'
prompt: |
  Oblicz krok po kroku wartość każdego wyrażenia:  
  a) $64 - 3 \cdot 4^2 + 18 : 6$  
  b) $(52 - 4 \cdot 9) : 2^2 + 17$
hint: 'Pamiętaj o drabinie pierwszeństwa: nawiasy → potęgowanie → mnożenie i dzielenie (od lewej) → dodawanie i odejmowanie (od lewej).'
steps:
  - label: 'Podpunkt a) – Zapisujemy wyrażenie'
    eq: '64 - 3 \cdot 4^2 + 18 : 6'
    op: 'Najpierw wykonujemy potęgowanie ($4^2 = 16$)'
    why: 'Potęgowanie ma pierwszeństwo przed mnożeniem, dzieleniem, dodawaniem i odejmowaniem.'
  - eq: '64 - 3 \cdot 16 + 18 : 6'
    op: 'Wykonujemy mnożenie i dzielenie ($3 \cdot 16 = 48$ oraz $18 : 6 = 3$)'
    why: 'Mnożenie i dzielenie liczymy przed dodawaniem i odejmowaniem.'
  - eq: '64 - 48 + 3'
    op: 'Odejmujemy od lewej strony ($64 - 48 = 16$)'
    why: 'Odejmowanie i dodawanie mają tę samą ważność, więc wykonujemy je od lewej do prawej.'
  - eq: '16 + 3'
    op: 'Dodajemy'
    why: 'Otrzymujemy końcowy wynik podpunktu a).'
  - eq: '19'
  - label: 'Podpunkt b) – Zapisujemy wyrażenie'
    eq: '(52 - 4 \cdot 9) : 2^2 + 17'
    op: 'Wewnątrz nawiasu najpierw mnożymy ($4 \cdot 9 = 36$)'
    why: 'Nawias liczymy najpierw, a w nawiasie mnożenie ma pierwszeństwo przed odejmowaniem.'
  - eq: '(52 - 36) : 2^2 + 17'
    op: 'Obliczamy różnicę w nawiasie ($52 - 36 = 16$) oraz potęgę ($2^2 = 4$)'
    why: 'Po obliczeniu nawiasu i potęgi zostaną już tylko dzielenie i dodawanie.'
  - eq: '16 : 4 + 17'
    op: 'Wykonujemy dzielenie ($16 : 4 = 4$)'
    why: 'Dzielenie wykonujemy przed dodawaniem.'
  - eq: '4 + 17'
    op: 'Dodajemy'
    why: 'Otrzymujemy końcowy wynik podpunktu b).'
  - eq: '21'
result: 'a) **$19$**, b) **$21$**.'
answer: '**Punktacja (4 pkt):** po 2 pkt za każdy podpunkt (1 pkt za poprawną kolejność działań, 1 pkt za bezbłędny wynik).'
```

```reveal
title: 'Zadanie 11 (4 pkt) – zakupy sportowe i reszta'
prompt: |
  Klasa IV c ma w skarbonce **145 zł** na sprzęt sportowy. Kupuje **6 jednakowych piłek** po **18 zł** za sztukę, a za pozostałe pieniądze chce kupić jak najwięcej skakanek po **9 zł** za sztukę.  
  a) Ile zapłaci za 6 piłek?  
  b) Ile najwięcej skakanek może kupić za resztę pieniędzy i ile złotych zostanie w skarbonce?
hint: 'Policz koszt piłek, odejmij go od 145 zł, a pozostałą kwotę podziel z resztą przez 9.'
steps:
  - label: 'Podpunkt a) – Koszt 6 piłek po 18 zł'
    eq: '6 \cdot 18'
    op: 'Rozbijamy $18$ na $10 + 8$'
    why: 'Dzięki rozdzielności mnożenia łatwo policzyć koszt piłek w pamięci.'
  - eq: '6 \cdot 10 + 6 \cdot 8'
    op: 'Obliczamy oba iloczyny i dodajemy'
    why: '$6 \cdot 10 = 60$, a $6 \cdot 8 = 48$.'
  - eq: '60 + 48 = 108\text{ zł}'
    op: 'Obliczamy, ile pieniędzy zostało po zakupie piłek (podpunkt b)'
    why: 'Od całej kwoty w skarbonce ($145\text{ zł}$) odejmujemy koszt piłek ($108\text{ zł}$).'
  - label: 'Podpunkt b) – Pozostała kwota'
    eq: '145\text{ zł} - 108\text{ zł} = 37\text{ zł}'
    op: 'Dzielimy $37\text{ zł}$ z resztą przez cenę jednej skakanki ($9\text{ zł}$)'
    why: 'Sprawdzamy, ile pełnych skakanek zmieści się w $37\text{ zł}$ i ile złotych zostanie w skarbonce.'
  - label: 'Podpunkt b) – Liczba skakanek i reszta'
    eq: '37 : 9 = 4\text{ r. }1'
    note: 'Ponieważ $4 \cdot 9 = 36$, a $37 - 36 = 1$.'
    op: 'Sprawdzamy całe rozliczenie zakupów'
    why: 'Koszt piłek, koszt $4$ skakanek ($36\text{ zł}$) oraz reszta ($1\text{ zł}$) muszą razem dać $145\text{ zł}$.'
  - label: 'Sprawdzenie'
    eq: '108\text{ zł} + 36\text{ zł} + 1\text{ zł} = 145\text{ zł}'
result: 'a) Za $6$ piłek klasa zapłaci **$108\text{ zł}$**; b) może kupić najwięcej **$4$ skakanki**, a w skarbonce zostanie **$1\text{ zł}$**.'
answer: '**Punktacja (4 pkt):** 1 pkt za koszt piłek; 1 pkt za pozostałą kwotę; 1 pkt za liczbę skakanek; 1 pkt za resztę i odpowiedź słowną.'
```

## Co warto powtórzyć?

Policz swoje punkty (z maksimum 20) i sprawdź w tabeli, do której lekcji warto na chwilę wrócić, jeśli gdzieś pojawiła się trudność:

| jeśli trudność sprawiło… | wróć do lekcji… |
|---|---|
| Zadania 1, 2 lub 9 (mnożenie i dzielenie dużych liczb) | Mnożenie przez liczbę dwucyfrową / Dzielenie pisemne |
| Zadanie 3 (podział czy mieszczenie) | Dzielenie jako podział i jako mieszczenie |
| Zadania 4 lub 5 (reszty i dni tygodnia) | Dzielenie z resztą / Reszty z dzielenia: liczby parzyste i dni tygodnia |
| Zadania 6 lub 8 (kwadraty i sześciany) | Potęgi: kwadraty i sześciany liczb |
| Zadania 7, 8 lub 10 (pułapki w kolejności działań) | Kolejność wykonywania działań |
| Zadanie 11 (budżet i zakupy krok po kroku) | Cena, ilość, wartość – ile zapłacę? |

```callout
kind: wskazowka
title: Jak czytać swój wynik?
text: |
  - **17–20 pkt**: świetna robota – materiał rozdziału jest opanowany bardzo pewnie!
  - **12–16 pkt**: dobry wynik – wróć tylko do 1–2 tematów z tabeli powyżej, gdzie uciekły punkty.
  - **poniżej 12 pkt**: spokojnie, po to jest ten sprawdzian próbny! Przejrzyj mapę z lekcji powtórkowej i rozwiąż jeszcze raz te zadania, które sprawiły kłopot.
```
