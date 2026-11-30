---
title: 'Powtórka i sprawdzian: podzielność i liczby pierwsze'
requirements: ["kl4-6.1.3", "kl4-6.1.4", "kl4-6.1.5", "kl4-6.1.6"]
minutes: 45
status: szkic
goals:
  - uporządkujesz w jednym miejscu wszystkie pojęcia i metody z rozdziału „Podzielność i liczby pierwsze”,
  - poćwiczysz cechy podzielności, liczby pierwsze, rozkład na czynniki pierwsze oraz NWD i NWW w zadaniach mieszanych,
  - sprawdzisz swoją gotowość na próbnym sprawdzianie z zadaniami zamkniętymi i otwartymi,
  - zdiagnozujesz, który temat warto jeszcze na chwilkę powtórzyć.
keywords: [powtórka, sprawdzian, dzielniki, wielokrotności, cechy podzielności, liczby pierwsze, rozkład na czynniki pierwsze, NWD, NWW]
---

## Mapa rozdziału

Za Tobą cały pierwszy rozdział piątej klasy! Zanim podejdziesz do próbnego sprawdzianu, przejrzyj pięć filarów podzielności i zobacz, jak wszystkie tematy łączą się ze sobą w jedną logiczną całość.

```steps
title: Podzielność i liczby pierwsze w pięciu krokach
steps:
  - icon: 🧩
    text: '**Dzielniki i wielokrotności**: dzielników liczby dodatniej jest skończenie wiele (szukamy ich **metodą par**), a wielokrotności jest nieskończenie wiele.'
  - icon: 🔍
    text: '**Cechy podzielności**: przez **$2, 5, 10$** decyduje ostatnia cyfra; przez **$4$** – dwie ostatnie cyfry (bo $100 = 4 \cdot 25$); przez **$3$ i $9$** – suma cyfr (bo $10 = 9 + 1$, $100 = 99 + 1$).'
  - icon: 🧱
    text: '**Liczby pierwsze i złożone**: pierwsza ma dokładnie **dwa** dzielniki, złożona – więcej niż dwa. **$0$ i $1$** nie należą do żadnej z tych grup, a **$2$** jest jedyną parzystą liczbą pierwszą.'
  - icon: 🌳
    text: '**Rozkład na czynniki pierwsze**: drzewkiem albo przy pionowej kresce każdą liczbę złożoną rozbijamy na jej unikalny zestaw cegiełek pierwszych (po prawej stronie kreski stoją wyłącznie liczby pierwsze!).'
  - icon: 🚌
    text: '**NWD i NWW**: NWD (wspólne czynniki) rozwiązuje zadania o cięciu i równym pakowaniu bez odpadów; NWW (cała pierwsza liczba razy brakujące czynniki drugiej) rozwiązuje zadania o spotkaniach i powtarzających się cyklach.'
done: Mapa gotowa – czas na rozgrzewkę!
```

Zanim sięgniesz po fiszki, zobacz jeszcze raz, jak z rozkładu na czynniki pierwsze rodzą się NWD i NWW – na liczbach $45$ i $60$ z dzisiejszego sprawdzianu.

```scene
model: matematyka/nwd-nww
title: 'Przypomnij sobie w obrazie: NWD i NWW z klocków pierwszych'
caption: Przejdź przewodnik, a potem ustaw własne liczby. Suwak „Etap” odsłania kolejno wspólne klocki, NWD i NWW.
height: 440
params: { tryb: czynniki, a: 45, b: 60, etap: 0, kawalek: 5 }
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: a, label: Pierwsza liczba, type: slider, min: 2, max: 60, step: 1, value: 45 }
  - { id: b, label: Druga liczba, type: slider, min: 2, max: 60, step: 1, value: 60 }
  - { id: kawalek, label: 'Długość kawałka (wstążki)', type: slider, min: 1, max: 30, step: 1, value: 5, unit: ' cm' }
steps:
  - title: Dwa rozkłady
    text: '$45 = 3 \cdot 3 \cdot 5$, a $60 = 2 \cdot 2 \cdot 3 \cdot 5$. Te same klocki pierwsze stoją jeden nad drugim.'
    state: { tryb: czynniki, a: 45, b: 60, etap: 0 }
  - title: Wspólne klocki
    text: 'W obu rozkładach są jedna trójka i jedna piątka – to wspólne kolumny.'
    focus: pary
    state: { tryb: czynniki, a: 45, b: 60, etap: 1 }
  - title: NWD – tylko wspólne
    text: '$\text{NWD}(45, 60) = 3 \cdot 5 = 15$. Dlatego kwiaciarka ułoży $15$ bukietów: po $3$ róże i $4$ tulipany.'
    focus: nwd
    state: { tryb: czynniki, a: 45, b: 60, etap: 2 }
  - title: NWW – wszystkie kolumny
    text: '$\text{NWW}(45, 60)$ to cała liczba $45$ i brakujące dwie dwójki z $60$: $45 \cdot 2 \cdot 2 = 180$. Sprawdzenie: $15 \cdot 180 = 45 \cdot 60$.'
    focus: nww
    state: { tryb: czynniki, a: 45, b: 60, etap: 3 }
  - title: 'Pułapka: wspólny, ale nie największy'
    text: 'Kawałki po $5$ cm tną wstążki $45$ cm i $60$ cm bez ścinków – ale $5$ to nie NWD. Kliknij „najdłuższe bez ścinków”: wyjdzie $15$ cm.'
    state: { tryb: nwd, a: 45, b: 60, kawalek: 5 }
parts:
  - id: rozklad-a
    name: Rozkład pierwszej liczby
    text: 'Klocki pierwsze, z których zbudowana jest pierwsza liczba (np. $45 = 3 \cdot 3 \cdot 5$).'
  - id: rozklad-b
    name: Rozkład drugiej liczby
    text: Klocki drugiej liczby – te same czynniki stoją w tej samej kolumnie.
  - id: pary
    name: Wspólne kolumny
    text: Klocek, który występuje w obu rozkładach.
  - id: nwd
    name: NWD
    text: Iloczyn tylko wspólnych klocków – największy wspólny dzielnik.
  - id: nww
    name: NWW
    text: Iloczyn wszystkich kolumn – najmniejsza liczba, w której mieszczą się oba rozkłady.
```

## Słowniczek przed sprawdzianem

Klikaj karty, aby sprawdzić, czy potrafisz wyjaśnić każde pojęcie własnymi słowami przed odsłonięciem odpowiedzi.

```flashcards
title: Fiszki z rozdziału 1
cards:
  - { front: 'Dzielnik liczby $a$', back: 'Liczba naturalna (różna od $0$), która dzieli $a$ bez reszty. Dla $a > 0$ najmniejszym dzielnikiem jest $1$, a największym sama liczba $a$.' }
  - { front: 'Wielokrotność liczby $a$', back: 'Liczba powstała z pomnożenia $a$ przez $0, 1, 2, 3, \dots$ Dodatnich wielokrotności jest nieskończenie wiele.' }
  - { front: 'Cecha podzielności przez 4', back: 'Liczba dzieli się przez $4$, gdy liczba utworzona z jej **dwóch ostatnich cyfr** dzieli się przez $4$ (np. $7324$, bo $24 : 4 = 6$; także końcówka `00`).' }
  - { front: 'Cecha podzielności przez 3 i 9', back: 'Liczba dzieli się przez $3$ (albo $9$), gdy **suma jej cyfr** dzieli się przez $3$ (albo $9$). Każda liczba podzielna przez $9$ dzieli się przez $3$, ale nie odwrotnie!' }
  - { front: 'Liczba pierwsza', back: 'Liczba naturalna większa od $1$, która ma dokładnie dwa dzielniki: $1$ i samą siebie (np. $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$).' }
  - { front: 'Dlaczego 1 nie jest pierwsza?', back: 'Ma tylko jeden dzielnik ($1$), a gdyby była pierwsza, rozkład na czynniki pierwsze przestałby być jednoznaczny.' }
  - { front: 'NWD(a, b)', back: 'Największy wspólny dzielnik – iloczyn **wspólnych** czynników pierwszych obu liczb. Gdy $\text{NWD}(a, b) = 1$, liczby są względnie pierwsze.' }
  - { front: 'NWW(a, b)', back: 'Najmniejsza dodatnia wspólna wielokrotność – pierwsza liczba pomnożona przez brakujące czynniki pierwsze drugiej. Zawsze zachodzi $\text{NWD} \cdot \text{NWW} = a \cdot b$.' }
```

## Szybkie dopasowanie

```match
title: Rozgrzewka – połącz pytanie z poprawnym wynikiem
pairs:
  - { left: 'Liczba dzielników liczby 16', right: '5 (nieparzysta, bo $16 = 4^2$)' }
  - { left: 'Rozkład liczby 75 na czynniki pierwsze', right: '$3 \cdot 5^2$' }
  - { left: 'Najmniejsza liczba pierwsza większa od 20', right: '23' }
  - { left: '$\text{NWD}(16, 24)$', right: '8' }
  - { left: '$\text{NWW}(9, 12)$', right: '36' }
  - { left: 'Czy 51 jest liczbą pierwszą?', right: 'Nie, bo $51 = 3 \cdot 17$' }
```

## Jak korzystać ze sprawdzianu

Przygotuj czystą kartkę i długopis – dokładnie tak, jak na prawdziwej klasówce. Najpierw rozwiąż **część testową** (8 pytań), a następnie zapisz na kartce pełne rozwiązania **trzech zadań otwartych**, zanim klikniesz przycisk odsłaniania odpowiedzi. Jeśli gdzieś pojawi się potknięcie, nic strasznego – od tego właśnie jest próbny sprawdzian!

## Próbny sprawdzian – część testowa

```quiz
title: Próbny sprawdzian – Podzielność i liczby pierwsze (8 pytań)
questions:
  - question: 'Ile wszystkich dzielników ma liczba 32?'
    options:
      - text: '6'
        correct: true
      - text: '5'
        feedback: 'Wypisz pary: $1 \cdot 32$, $2 \cdot 16$, $4 \cdot 8$ – każda para to dwa dzielniki, razem 6!'
      - text: '4'
      - text: '8'
    explanation: '$D_{32} = \{1, 2, 4, 8, 16, 32\}$ – dokładnie $6$ dzielników.'
  - question: 'Która z poniższych liczb dzieli się jednocześnie przez 4 i przez 9?'
    options:
      - text: '5148'
        correct: true
      - text: '5144'
        feedback: 'Dzieli się przez $4$ (końcówka $44$), ale suma cyfr $5 + 1 + 4 + 4 = 14$ nie dzieli się przez $9$.'
      - text: '5130'
        feedback: 'Suma cyfr $5 + 1 + 3 + 0 = 9$ (dzieli się przez $9$), ale dwie ostatnie cyfry $30$ nie dzielą się przez $4$.'
      - text: '5124'
        feedback: 'Końcówka $24$ dzieli się przez $4$, ale suma cyfr $5 + 1 + 2 + 4 = 12$ dzieli się tylko przez $3$, a nie przez $9$!'
    explanation: |
      Sprawdzamy obie cechy podzielności dla liczby $5148$:

      $$
      48 : 4 = 12
      $$

      $$
      5 + 1 + 4 + 8 = 18
      $$

      Końcówka $48$ dzieli się przez $4$, a suma cyfr $18$ dzieli się przez $9$.
  - question: 'W czterocyfrowej liczbie $2\square 35$ zastąp kwadracik cyfrą tak, aby liczba dzieliła się przez 3, ale NIE dzieliła się przez 9. Która cyfra spełnia oba warunki?'
    options:
      - text: '2'
        correct: true
      - text: '8'
        feedback: 'Dla cyfry $8$ suma cyfr wynosi $2 + 8 + 3 + 5 = 18$, więc liczba dzieli się również przez $9$!'
      - text: '4'
        feedback: 'Dla cyfry $4$ suma cyfr wynosi $14$, co nie dzieli się przez $3$.'
      - text: '1'
        feedback: 'Dla cyfry $1$ suma cyfr wynosi $11$, co nie dzieli się przez $3$.'
    explanation: 'Suma znanych cyfr to $2 + 3 + 5 = 10$. Dla $\square = 2$ suma to $12$ – dzieli się przez $3$, a nie dzieli przez $9$ (pasowałaby też cyfra $5$, dająca sumę $15$).'
  - question: 'W którym zestawie znajdują się WYŁĄCZNIE liczby pierwsze?'
    options:
      - text: '2, 13, 29, 41'
        correct: true
      - text: '1, 7, 19, 31'
        feedback: 'Liczba $1$ nie jest liczbą pierwszą!'
      - text: '5, 17, 37, 51'
        feedback: 'Liczba $51$ jest złożona, bo $51 = 3 \cdot 17$.'
      - text: '3, 23, 47, 91'
        feedback: 'Liczba $91$ jest złożona, bo $91 = 7 \cdot 13$.'
    explanation: 'Każda z liczb $2, 13, 29, 41$ ma dokładnie dwa dzielniki: $1$ i samą siebie.'
  - question: 'Który zapis to poprawny rozkład liczby 144 na czynniki pierwsze?'
    options:
      - text: '$2^4 \cdot 3^2$'
        correct: true
      - text: '$2^3 \cdot 3^2$'
        feedback: '$2^3 \cdot 3^2 = 8 \cdot 9 = 72$, czyli połowa liczby $144$.'
      - text: '$2^2 \cdot 6^2$'
        feedback: 'Iloczyn daje $144$, ale $6$ jest liczbą złożoną!'
      - text: '$2^4 \cdot 9$'
        feedback: 'Liczba $9$ jest złożona – trzeba ją zapisać jako $3^2$.'
    explanation: |
      Zapisujemy $144$ jako iloczyn dwóch dwunastek:

      $$
      144 = 12 \cdot 12
      $$

      Rozkładamy każdą dwunastkę na czynniki pierwsze ($12 = 2^2 \cdot 3$):

      $$
      (2^2 \cdot 3) \cdot (2^2 \cdot 3) = 2^4 \cdot 3^2
      $$
  - question: 'Ile wynosi $\text{NWD}(45, 60)$?'
    options:
      - text: '15'
        correct: true
      - text: '5'
        feedback: '$5$ jest wspólnym dzielnikiem, ale obie liczby dzielą się też przez $3$ – wspólny dzielnik jest trzy razy większy!'
      - text: '3'
        feedback: 'Obie liczby dzielą się nie tylko przez $3$, ale i przez $5$.'
      - text: '180'
        feedback: '$180$ to $\text{NWW}(45, 60)$, a pytamy o NWD.'
    explanation: |
      Rozkładamy obie liczby na czynniki pierwsze:

      $$
      45 = 3 \cdot 3 \cdot 5
      $$

      $$
      60 = 2 \cdot 2 \cdot 3 \cdot 5
      $$

      Mnożymy wspólne czynniki obu rozkładów:

      $$
      \text{NWD}(45, 60) = 3 \cdot 5 = 15
      $$
  - question: 'Ile wynosi $\text{NWW}(14, 21)$?'
    options:
      - text: '42'
        correct: true
      - text: '7'
        feedback: '$7$ to $\text{NWD}(14, 21)$, a szukamy wspólnej wielokrotności!'
      - text: '294'
        feedback: '$14 \cdot 21 = 294$ jest wspólną wielokrotnością, ale da się dużo mniejszą, bo liczby dzielą wspólny czynnik $7$.'
      - text: '28'
        feedback: '$28$ nie dzieli się przez $21$.'
    explanation: |
      Rozkładamy obie liczby na czynniki pierwsze:

      $$
      14 = 2 \cdot 7
      $$

      $$
      21 = 3 \cdot 7
      $$

      Bierzemy całą liczbę $21$ i dopisujemy brakującą dwójkę z rozkładu $14$:

      $$
      \text{NWW}(14, 21) = 21 \cdot 2 = 42
      $$
  - question: 'Zaznacz WSZYSTKIE zdania prawdziwe dla liczby $K = 2^2 \cdot 3 \cdot 5 \cdot 11$.'
    multiple: true
    options:
      - text: 'Liczba $K$ dzieli się przez 10.'
        correct: true
      - text: 'Liczba $K$ dzieli się przez 12.'
        correct: true
      - text: 'Liczba $K$ dzieli się przez 9.'
        feedback: '$9 = 3 \cdot 3$ wymaga dwóch trójek, a w rozkładzie $K$ jest tylko jedna trójka.'
      - text: 'Liczba $K$ dzieli się przez 33.'
        correct: true
    explanation: |
      Z czynników pierwszych liczby $K = 2^2 \cdot 3 \cdot 5 \cdot 11$ można ułożyć dzielniki $10$, $12$ oraz $33$:

      $$
      2 \cdot 5 = 10
      $$

      $$
      2^2 \cdot 3 = 12
      $$

      $$
      3 \cdot 11 = 33
      $$

      Brakuje jednak drugiej trójki ($9 = 3 \cdot 3$), więc liczba $K$ nie dzieli się przez $9$.
```

## Próbny sprawdzian – zadania otwarte

```reveal
title: Zadanie otwarte 1 – zagadki z podzielnością
prompt: |
  Dana jest czterocyfrowa liczba $63\square 4$, w której zakryto cyfrę dziesiątek.
  a) Wypisz wszystkie cyfry, które można wpisać w miejsce $\square$, aby liczba dzieliła się przez **$3$**.
  b) Wypisz wszystkie cyfry, dla których liczba dzieli się jednocześnie przez **$4$** i przez **$9$**. Uzasadnij odpowiedź.
hint: 'W a) oblicz sumę $6 + 3 + 4 = 13$. W b) wypisz osobno warunki dla $9$ (suma cyfr!) i dla $4$ (końcówka $\square 4$), a potem wybierz cyfry wspólne.'
steps:
  - label: 'Podpunkt a) – Suma cyfr liczby $63\square 4$'
    text: 'Dodajemy znane cyfry, aby skorzystać z cechy podzielności przez $3$.'
    eq: '6 + 3 + \square + 4 = 13 + \square'
    op: 'Dobieramy cyfrę $\square$ tak, aby suma $13 + \square$ dzieliła się przez $3$'
    why: 'Możliwe sumy podzielne przez $3$ to $15$, $18$ oraz $21$ (kolejna wielokrotność, $24$, wymagałaby $\square = 11$, co nie jest cyfrą).'
  - label: 'Podpunkt a) – Wszystkie pasujące cyfry'
    eq: '\square \in \{2, 5, 8\}'
    note: 'Otrzymujemy liczby: **$6324$, $6354$, $6384$**.'
    op: 'Sprawdzamy warunek podzielności przez $9$ (podpunkt b)'
    why: 'Aby liczba dzieliła się jednocześnie przez $4$ i przez $9$, najpierw wybieramy cyfry spełniające warunek podzielności przez $9$.'
  - label: 'Podpunkt b) – Warunek podzielności przez $9$'
    text: 'Suma cyfr $13 + \square$ musi wynosić $18$ (bo $27$ wymagałoby $\square = 14$), więc jedyną kandydatką jest $\square = 5$ (liczba $6354$).'
    eq: '13 + \square = 18'
    op: 'Sprawdzamy cechę podzielności przez $4$ dla liczby $6354$'
    why: 'O podzielności przez $4$ decyduje liczba utworzona z dwóch ostatnich cyfr, czyli $54$.'
  - label: 'Podpunkt b) – Test podzielności przez $4$ dla końcówki $54$'
    eq: '54 : 4 = 13\text{ r. }2'
    note: 'Liczba $54$ nie dzieli się bez reszty przez $4$, więc jedyna kandydatka odpada!'
result: 'a) Pasują cyfry **$2$, $5$ i $8$** (liczby $6324$, $6354$, $6384$). b) **Nie istnieje żadna taka cyfra**! (*Samokontrola:* jeśli dla podzielności przez $9$ wskazano tylko $5$, sprawdzono $54 : 4$ i wyciągnięto wniosek o braku rozwiązania – pełne punkty!)'
```

```reveal
title: Zadanie otwarte 2 – rozkład, NWD i NWW liczb 54 i 72
prompt: |
  Rozłóż liczby **$54$** oraz **$72$** na czynniki pierwsze (za pomocą pionowej kreski albo drzewka), a następnie wyznacz:
  a) $\text{NWD}(54, 72)$,
  b) $\text{NWW}(54, 72)$.
  Sprawdź swoje obliczenia iloczynem $\text{NWD} \cdot \text{NWW}$.
hint: 'Uważaj, aby po prawej stronie kreski wpisywać tylko liczby pierwsze ($2$ i $3$).'
steps:
  - label: 'Krok 1 – Rozkład liczby $54$ na czynniki pierwsze'
    text: 'Dzielimy $54$ przez $2$, a potem trzy razy przez $3$ ($54 = 2 \cdot 27$).'
    eq: '54 = 2 \cdot 3 \cdot 3 \cdot 3'
    note: 'W zapisie potęgowym: $54 = 2 \cdot 3^3$.'
    op: 'Rozkładamy liczbę $72$ na czynniki pierwsze'
    why: 'Z obu rozkładów obok siebie od razu odczytamy wspólne i brakujące czynniki pierwsze.'
  - label: 'Krok 2 – Rozkład liczby $72$ na czynniki pierwsze'
    text: 'Dzielimy $72$ trzy razy przez $2$ i dwa razy przez $3$ ($72 = 8 \cdot 9$).'
    eq: '72 = 2 \cdot 2 \cdot 2 \cdot 3 \cdot 3'
    note: 'W zapisie potęgowym: $72 = 2^3 \cdot 3^2$.'
    op: 'Wybieramy wspólne czynniki z obu rozkładów (podpunkt a)'
    why: 'W obu rozkładach powtarzają się dokładnie jedna dwójka i dwie trójki.'
  - label: 'Podpunkt a) – Największy wspólny dzielnik'
    eq: '\text{NWD}(54, 72) = 2 \cdot 3 \cdot 3 = 18'
    op: 'Do liczby $72$ dopisujemy brakujące czynniki z rozkładu $54$ (podpunkt b)'
    why: 'W liczbie $72$ są już dwójka i dwie trójki – z rozkładu $54$ brakuje wyłącznie trzeciej trójki.'
  - label: 'Podpunkt b) – Najmniejsza wspólna wielokrotność'
    eq: '\text{NWW}(54, 72) = 72 \cdot 3 = 216'
    op: 'Sprawdzamy oba wyniki własnością $\text{NWD} \cdot \text{NWW} = 54 \cdot 72$'
    why: 'Zgodność obu iloczynów potwierdza w stu procentach, że NWD i NWW zostały wyznaczone bezbłędnie.'
  - label: 'Krok 5 – Sprawdzenie obliczeń'
    eq: '18 \cdot 216 = 3888 \quad \text{oraz} \quad 54 \cdot 72 = 3888'
result: 'a) **$\text{NWD}(54, 72) = 18$**. b) **$\text{NWW}(54, 72) = 216$**. Sprawdzenie daje po obu stronach $3888$ – wyniki są w stu procentach poprawne!'
```

```reveal
title: Zadanie otwarte 3 – dwa zadania z życia (wybierz NWD albo NWW!)
prompt: |
  Rozwiąż oba podpunkty i zapisz wyraźnie, z którego narzędzia (NWD czy NWW) korzystasz:
  a) Kwiaciarka ma **$45$ czerwonych róż** i **$60$ białych tulipanów**. Chce ułożyć **jak najwięcej jednakowych bukietów**, zużywając wszystkie kwiaty. Ile bukietów powstanie i ile róż oraz tulipanów będzie w każdym bukiecie?
  b) Z przystanku o godzinie **9:00** odjechały jednocześnie dwa tramwaje: linia nr 3 kursuje co **$15$ minut**, a linia nr 8 co **$20$ minut**. O której godzinie oba tramwaje znów odjadą razem z tego przystanku?
hint: 'W a) dzielisz kwiaty na równe pakiety bez reszty. W b) czekasz na kolejne wspólne spotkanie powtarzających się kursów.'
steps:
  - label: 'Podpunkt a) – Rozkłady liczb $45$ i $60$ (wybieramy NWD)'
    text: 'Dzielimy kwiaty na największą możliwą liczbę równych bukietów bez reszty – korzystamy z **NWD**.'
    eq: '45 = 3 \cdot 3 \cdot 5 \quad \text{oraz} \quad 60 = 2 \cdot 2 \cdot 3 \cdot 5'
    op: 'Mnożymy wspólne czynniki pierwsze ($3$ i $5$)'
    why: 'Iloczyn wspólnych czynników daje największą liczbę jednakowych bukietów.'
  - label: 'Podpunkt a) – Liczba bukietów ($\text{NWD}$)'
    eq: '\text{NWD}(45, 60) = 3 \cdot 5 = 15'
    op: 'Dzielimy liczby róż i tulipanów przez $15$'
    why: 'Sprawdzamy, po ile kwiatów każdego rodzaju trafi do jednego bukietu.'
  - label: 'Podpunkt a) – Skład jednego bukietu'
    eq: '45 : 15 = 3\text{ róże} \quad \text{oraz} \quad 60 : 15 = 4\text{ tulipany}'
    op: 'Rozkładamy liczby $15$ i $20$ dla podpunktu b) (wybieramy NWW)'
    why: 'Kursy tramwajów powtarzają się cyklicznie, więc najbliższe wspólne spotkanie wyznacza **NWW**.'
  - label: 'Podpunkt b) – Rozkłady liczb $15$ i $20$'
    eq: '15 = 3 \cdot 5 \quad \text{oraz} \quad 20 = 2 \cdot 2 \cdot 5'
    op: 'Do liczby $20$ dopisujemy brakujący czynnik $3$ z liczby $15$'
    why: 'Najmniejsza wspólna wielokrotność musi zawierać wszystkie czynniki obu liczb.'
  - label: 'Podpunkt b) – Czas do wspólnego odjazdu ($\text{NWW}$)'
    eq: '\text{NWW}(15, 20) = 20 \cdot 3 = 60\text{ minut}'
    note: '$60$ minut to dokładnie $1$ godzina, więc do godziny $9:00$ dodajemy jedną godzinę.'
result: 'a) Powstanie **$15$ jednakowych bukietów**, w każdym będą **$3$ róże** i **$4$ tulipany** (NWD). b) Oba tramwaje odjadą razem ponownie o godzinie **$10:00$** (NWW).'
```

## Co warto powtórzyć?

Zrób krótki rachunek sumienia po próbnym sprawdzianie – każde potknięcie to cenna wskazówka:
- **Mylisz dzielniki z wielokrotnościami lub gubisz dzielniki?** Wróć do lekcji *Dzielniki i wielokrotności liczb* i poćwicz **metodę par**.
- **Wpadki na podzielności przez 4 albo na zadaniach z brakującą cyfrą?** Zajrzyj do tabeli w lekcji *Cechy podzielności przez 2, 3, 4, 5, 9 i 10*.
- **Dajesz się nabrać na 1, 51 albo 91?** Powtórz test pierwszości przez $2, 3, 5, 7$ w lekcji *Liczby pierwsze i złożone*.
- **Zdarza się wpisać liczbę złożoną po prawej stronie pionowej kreski?** Poćwicz trzy rozkłady w lekcji *Rozkład liczby na czynniki pierwsze*.
- **Wahasz się między NWD a NWW w zadaniach tekstowych?** Przeczytaj jeszcze raz tabelę-kompas w lekcji *NWD i NWW* i pamiętaj o sprawdzeniu $\text{NWD} \cdot \text{NWW} = a \cdot b$.

## Podsumowanie

- Znasz już cały warsztat podzielności: dzielniki (metoda par), wielokrotności oraz szybkie cechy podzielności przez **$2, 3, 4, 5, 9$ i $10$**.
- Rozróżniasz liczby pierwsze i złożone oraz pamiętasz wyjątkową rolę **$0$, $1$** (ani pierwsze, ani złożone) i **$2$** (jedyna parzysta liczba pierwsza).
- Potrafisz rozłożyć każdą liczbę złożoną na jej unikalny zestaw **czynników pierwszych**, a z tego rozkładu wyznaczać **NWD** i **NWW**.
- Te umiejętności przydadzą się już w kolejnym rozdziale – **NWD** posłuży do błyskawicznego skracania ułamków, a **NWW** do znajdowania najmniejszego wspólnego mianownika!
