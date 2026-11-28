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
    text: Klocki pierwsze, z których zbudowana jest pierwsza liczba (np. $45 = 3 \cdot 3 \cdot 5$).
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
    explanation: 'Dla $5148$: końcówka $48$ dzieli się przez $4$ ($48 : 4 = 12$), a suma cyfr $5 + 1 + 4 + 8 = 18$ dzieli się przez $9$.'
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
    explanation: '$144 = 12 \cdot 12 = (2^2 \cdot 3) \cdot (2^2 \cdot 3) = 2^4 \cdot 3^2$.'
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
    explanation: '$45 = 3 \cdot 3 \cdot 5$, $60 = 2 \cdot 2 \cdot 3 \cdot 5$. Wspólne czynniki to $3 \cdot 5 = 15$.'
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
    explanation: '$14 = 2 \cdot 7$, $21 = 3 \cdot 7$. Bierzemy $21$ i dopisujemy brakującą dwójkę: $21 \cdot 2 = 42$.'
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
    explanation: 'W $K$ mamy: $2 \cdot 5 = 10$ (TAK), $2^2 \cdot 3 = 12$ (TAK), $3 \cdot 11 = 33$ (TAK). Brakuje drugiej trójki, więc $K$ nie dzieli się przez $9$.'
```

## Próbny sprawdzian – zadania otwarte

```reveal
title: Zadanie otwarte 1 – zagadki z podzielnością
prompt: |
  Dana jest czterocyfrowa liczba $63\square 4$, w której zakryto cyfrę dziesiątek.
  a) Wypisz wszystkie cyfry, które można wpisać w miejsce $\square$, aby liczba dzieliła się przez **$3$**.
  b) Wypisz wszystkie cyfry, dla których liczba dzieli się jednocześnie przez **$4$** i przez **$9$**. Uzasadnij odpowiedź.
hint: 'W a) oblicz sumę $6 + 3 + 4 = 13$. W b) wypisz osobno warunki dla $9$ (suma cyfr!) i dla $4$ (końcówka $\square 4$), a potem wybierz cyfry wspólne.'
answer: |
  a) **Podzielność przez 3**:
  Suma cyfr wynosi $6 + 3 + \square + 4 = 13 + \square$.
  Aby $13 + \square$ dzieliło się przez $3$, musi wynosić $15$, $18$ albo $21$.
  Zatem $\square \in \{2, 5, 8\}$ (liczby: **$6324$, $6354$, $6384$**).

  b) **Jednocześnie przez 4 i przez 9**:
  - Warunek podzielności przez $9$: suma $13 + \square$ musi wynosić $18$ (bo $27$ wymagałoby $\square = 14$, co nie jest cyfrą). Jedyna możliwa cyfra to **$\square = 5$** (liczba $6354$).
  - Sprawdzamy warunek podzielności przez $4$ dla końcówki **$54$**: $54 : 4 = 13\text{ r. }2$ – nie dzieli się przez $4$!

  **Wniosek**: Nie istnieje **żadna** taka cyfra! (Podchwytliwe zadanie – warto zawsze sprawdzić oba warunki!)

  **Samokontrola**: Jeśli udało się zauważyć, że dla podzielności przez $9$ pasuje tylko $5$, a potem sprawdzić $54 : 4$ i wyciągnąć wniosek o braku rozwiązania – pełne punkty!
```

```reveal
title: Zadanie otwarte 2 – rozkład, NWD i NWW liczb 54 i 72
prompt: |
  Rozłóż liczby **$54$** oraz **$72$** na czynniki pierwsze (za pomocą pionowej kreski albo drzewka), a następnie wyznacz:
  a) $\text{NWD}(54, 72)$,
  b) $\text{NWW}(54, 72)$.
  Sprawdź swoje obliczenia iloczynem $\text{NWD} \cdot \text{NWW}$.
hint: 'Uważaj, aby po prawej stronie kreski wpisywać tylko liczby pierwsze ($2$ i $3$).'
answer: |
  **Rozkłady na czynniki pierwsze**:
  - $54 = 2 \cdot 27 = \mathbf{2} \cdot \mathbf{3} \cdot \mathbf{3} \cdot 3 = 2 \cdot 3^3$
  - $72 = 8 \cdot 9 = \mathbf{2} \cdot 2 \cdot 2 \cdot \mathbf{3} \cdot \mathbf{3} = 2^3 \cdot 3^2$

  a) **Wspólne czynniki** to jedna dwójka i dwie trójki:
  $$\text{NWD}(54, 72) = 2 \cdot 3 \cdot 3 = \mathbf{18}$$

  b) Bierzemy całą liczbę $72$ ($2 \cdot 2 \cdot 2 \cdot 3 \cdot 3$) i dopisujemy brakującą trzecią trójkę z rozkładu $54$:
  $$\text{NWW}(54, 72) = 72 \cdot 3 = \mathbf{216}$$

  **Sprawdzenie**:
  $$\text{NWD} \cdot \text{NWW} = 18 \cdot 216 = 3888 \quad \text{oraz} \quad 54 \cdot 72 = 3888$$
  Wyniki są w stu procentach poprawne!
```

```reveal
title: Zadanie otwarte 3 – dwa zadania z życia (wybierz NWD albo NWW!)
prompt: |
  Rozwiąż oba podpunkty i zapisz wyraźnie, z którego narzędzia (NWD czy NWW) korzystasz:
  a) Kwiaciarka ma **$45$ czerwonych róż** i **$60$ białych tulipanów**. Chce ułożyć **jak najwięcej jednakowych bukietów**, zużywając wszystkie kwiaty. Ile bukietów powstanie i ile róż oraz tulipanów będzie w każdym bukiecie?
  b) Z przystanku o godzinie **9:00** odjechały jednocześnie dwa tramwaje: linia nr 3 kursuje co **$15$ minut**, a linia nr 8 co **$20$ minut**. O której godzinie oba tramwaje znów odjadą razem z tego przystanku?
hint: 'W a) dzielisz kwiaty na równe pakiety bez reszty. W b) czekasz na kolejne wspólne spotkanie powtarzających się kursów.'
answer: |
  a) Dzielimy kwiaty na największą możliwą liczbę równych bukietów bez reszty – korzystamy z **NWD**!
  - $45 = \mathbf{3} \cdot 3 \cdot \mathbf{5}$
  - $60 = 2 \cdot 2 \cdot \mathbf{3} \cdot \mathbf{5}$
  - $\text{NWD}(45, 60) = 3 \cdot 5 = \mathbf{15}$

  Powstanie **$15$ jednakowych bukietów**. W każdym bukiecie znajdą się $45 : 15 = \mathbf{3\text{ róże}}$ oraz $60 : 15 = \mathbf{4\text{ tulipany}}$.

  b) Zdarzenia powtarzają się cyklicznie i szukamy najbliższego spotkania – korzystamy z **NWW**!
  - $15 = 3 \cdot 5$
  - $20 = 2 \cdot 2 \cdot 5$
  - $\text{NWW}(15, 20) = 20 \cdot 3 = \mathbf{60\text{ minut}}$ (czyli równo $1$ godzina)

  Oba tramwaje odjadą razem ponownie o godzinie **$10:00$**.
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
