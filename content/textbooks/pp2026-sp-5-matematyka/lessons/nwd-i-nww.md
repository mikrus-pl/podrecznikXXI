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

```scene
model: matematyka/nwd-nww
title: Cięcie wstążek
caption: Zmieniaj długość kawałka suwakiem albo kliknij wspólny dzielnik. Różowe pola to ścinki.
height: 440
params: { tryb: nwd, a: 36, b: 48, kawalek: 4 }
controls:
  - { id: kawalek, label: Długość kawałka, type: slider, min: 1, max: 30, step: 1, value: 4, unit: ' cm' }
  - { id: a, label: Niebieska wstążka, type: slider, min: 2, max: 60, step: 1, value: 36, unit: ' cm' }
  - { id: b, label: Żółta wstążka, type: slider, min: 2, max: 60, step: 1, value: 48, unit: ' cm' }
steps:
  - title: Po 4 cm
    text: 'Kawałki po $4$ cm pasują do obu wstążek: $36 : 4 = 9$ i $48 : 4 = 12$. Bez ścinków – ale są krótkie.'
    state: { a: 36, b: 48, kawalek: 4 }
  - title: Po 8 cm
    text: '$48 : 8 = 6$, ale $36 : 8 = 4$ r. $4$. Z niebieskiej wstążki zostaje ścinek $4$ cm.'
    focus: scinek
    state: { a: 36, b: 48, kawalek: 8 }
  - title: Po 18 cm
    text: 'Teraz kłopot ma żółta: $48 : 18 = 2$ r. $12$. Kawałek musi dzielić **obie** długości.'
    focus: scinek
    state: { a: 36, b: 48, kawalek: 18 }
  - title: Wspólne dzielniki
    text: 'Bez ścinków tną tylko wspólne dzielniki $36$ i $48$: $1, 2, 3, 4, 6, 12$. Kliknij każdy i sprawdź.'
    focus: dzielniki
    state: { a: 36, b: 48, kawalek: 6 }
  - title: Najdłuższy kawałek
    text: 'Największy wspólny dzielnik to $12$: $3$ niebieskie i $4$ żółte kawałki, razem $7$. $\text{NWD}(36, 48) = 12$.'
    state: { a: 36, b: 48, kawalek: 12 }
parts:
  - id: wstazka-a
    name: Niebieska wstążka
    text: Ma $36$ cm. Kreski pokazują, gdzie tniemy.
  - id: wstazka-b
    name: Żółta wstążka
    text: Ma $48$ cm. Tniemy ją na kawałki tej samej długości.
  - id: scinek
    name: Ścinek
    text: Zostaje, gdy długość kawałka nie dzieli długości wstążki.
  - id: dzielniki
    name: Wspólne dzielniki
    text: Długości, które tną obie wstążki bez ścinków. Największa z nich to NWD.
```

Szukamy długości, która dzieli bez reszty zarówno $36$, jak i $48$ – czyli **wspólnego dzielnika**! Wypiszmy wszystkie dzielniki obu liczb:
- $D_{36} = \{\mathbf{1}, \mathbf{2}, \mathbf{3}, \mathbf{4}, \mathbf{6}, 9, \mathbf{12}, 18, 36\}$
- $D_{48} = \{\mathbf{1}, \mathbf{2}, \mathbf{3}, \mathbf{4}, \mathbf{6}, 8, \mathbf{12}, 16, 24, 48\}$

Wspólne dzielniki to $1, 2, 3, 4, 6$ i **$12$**. Skoro kawałki mają być możliwie najdłuższe, wybieramy największy z nich – **$12\text{ cm}$**! Nina dostanie $36 : 12 = 3$ niebieskie kawałki i $48 : 12 = 4$ żółte (razem $7$ równych kawałków bez ścinków!).

Zapisujemy:
$$
\text{NWD}(36, 48) = 12
$$

### Zagadka 2: Dwa autobusy na przystanku (NWW)

O godzinie **8:00** z przystanku pod szkołą odjeżdżają jednocześnie dwa autobusy. Linia A kursuje co **12 minut**, a linia B co **18 minut**. O której godzinie oba autobusy znów spotkają się na przystanku i odjadą razem?

```scene
model: matematyka/nwd-nww
title: Dwa autobusy
caption: Przesuń suwak czasu albo kliknij „jedź do wspólnego”. Podświetlone pasy to wspólne odjazdy.
height: 440
params: { tryb: nww, a: 12, b: 18, t: 0, godzina: 8 }
controls:
  - { id: t, label: Minuty po 8:00, type: slider, min: 0, max: 120, step: 1, value: 0 }
  - { id: a, label: Linia A co, type: slider, min: 2, max: 30, step: 1, value: 12, unit: ' min' }
  - { id: b, label: Linia B co, type: slider, min: 2, max: 30, step: 1, value: 18, unit: ' min' }
steps:
  - title: Razem o 8:00
    text: 'O $8{:}00$ oba autobusy ruszają razem. Linia A wraca co $12$ minut, linia B – co $18$.'
    focus: zegar
    state: { a: 12, b: 18, t: 0 }
  - title: Mijają się
    text: 'Po $24$ minutach linia A odjechała już dwa razy ($12, 24$), linia B raz ($18$). Jeszcze ani razu razem.'
    focus: linia-a
    state: { a: 12, b: 18, t: 24 }
  - title: Pierwsze spotkanie
    text: 'Po $36$ minutach odjeżdżają razem – o $8{:}36$. $36$ to najmniejsza wspólna wielokrotność: $\text{NWW}(12, 18) = 36$.'
    focus: wspolny
    state: { a: 12, b: 18, t: 36 }
  - title: I znowu co 36 minut
    text: 'Następne wspólne odjazdy są po $72$ minutach ($9{:}12$), potem $9{:}48$ – co $36$ minut.'
    state: { a: 12, b: 18, t: 72 }
  - title: Gdy jedna liczba dzieli drugą
    text: 'Co $6$ i co $24$ minuty: każdy odjazd linii B jest też odjazdem linii A. NWW to większa liczba – $24$.'
    state: { a: 6, b: 24, t: 24 }
  - title: Bez wspólnych czynników
    text: 'Co $8$ i co $15$ minut: spotkanie dopiero po $8 \cdot 15 = 120$ minutach, o $10{:}00$.'
    state: { a: 8, b: 15, t: 120 }
parts:
  - id: linia-a
    name: Linia A
    text: Odjazdy co $a$ minut – kolejne wielokrotności $a$. Wypełniony autobus już odjechał.
  - id: linia-b
    name: Linia B
    text: Odjazdy co $b$ minut – kolejne wielokrotności $b$.
  - id: wspolny
    name: Wspólny odjazd
    text: Minuty, które są wielokrotnością obu liczb. Pierwszy taki pas (po starcie) to NWW.
  - id: zegar
    name: Teraz
    text: Biała kreska to bieżąca chwila. Przesuwa ją suwak czasu.
  - id: przycisk
    name: Jedź do wspólnego
    text: Przesuwa czas do najbliższego wspólnego odjazdu.
```

Wypiszmy minuty po godzinie 8:00, w których odjeżdża każda linia (to nic innego jak dodatnie wielokrotności!):
- Linia A (co $12$ min): $12, \ 24, \ \mathbf{36}, \ 48, \ 60, \ \mathbf{72}, \ 84, \dots$
- Linia B (co $18$ min): $18, \ \mathbf{36}, \ 54, \ \mathbf{72}, \ 90, \dots$

Pierwsze wspólne spotkanie nastąpi po **$36$ minutach** – dokładnie o godzinie **8:36** (a kolejne o 9:12, 9:48 itd.).

Zapisujemy:
$$
\text{NWW}(12, 18) = 36
$$

```callout
kind: definicja
title: NWD i NWW
text: |
  - **NWD** (**Największy Wspólny Dzielnik**) liczb $a$ i $b$ to największa liczba naturalna, która dzieli bez reszty zarówno $a$, jak i $b$.
  - **NWW** (**Najmniejsza Wspólna Wielokrotność**) liczb $a$ i $b$ to najmniejsza **dodatnia** liczba naturalna, która jest wielokrotnością zarówno $a$, jak i $b$.
```

## Jak liczyć NWD i NWW z rozkładu na czynniki pierwsze?

Dla małych liczb łatwo wypisać dzielniki albo wielokrotności. Ale co zrobić dla liczb takich jak **$72$ i $120$** albo **$42$ i $60$**? Tu właśnie błyszczy **rozkład na czynniki pierwsze** z poprzedniej lekcji!

```scene
model: matematyka/nwd-nww
title: Klocki pierwsze w kolumnach
caption: Te same czynniki stoją jeden nad drugim. Przesuń suwak „Etap” albo kliknij pod rysunkiem.
height: 440
params: { tryb: czynniki, a: 36, b: 48, etap: 0 }
controls:
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: a, label: Pierwsza liczba, type: slider, min: 2, max: 60, step: 1, value: 36 }
  - { id: b, label: Druga liczba, type: slider, min: 2, max: 60, step: 1, value: 48 }
steps:
  - title: Dwa rozkłady
    text: '$36 = 2 \cdot 2 \cdot 3 \cdot 3$ i $48 = 2 \cdot 2 \cdot 2 \cdot 2 \cdot 3$. Ustawiamy klocki tak, żeby te same liczby stały w jednej kolumnie.'
    state: { a: 36, b: 48, etap: 0 }
  - title: Wspólne klocki
    text: 'W obu rozkładach są dwie dwójki i jedna trójka – zakreślone kolumny.'
    focus: pary
    state: { a: 36, b: 48, etap: 1 }
  - title: NWD
    text: 'Wspólny dzielnik może używać tylko wspólnych klocków: $\text{NWD}(36, 48) = 2 \cdot 2 \cdot 3 = 12$.'
    focus: nwd
    state: { a: 36, b: 48, etap: 2 }
  - title: NWW
    text: 'Dla $12$ i $18$: bierzemy całą dwunastkę $2 \cdot 2 \cdot 3$ i dokładamy brakującą trójkę z $18$. $\text{NWW}(12, 18) = 36$.'
    focus: nww
    state: { a: 12, b: 18, etap: 3 }
  - title: 24 i 36
    text: 'Wspólne są $2, 2, 3$, a NWW to wszystkie kolumny: $\text{NWD}(24, 36) = 12$, $\text{NWW}(24, 36) = 72$. Sprawdzenie na dole.'
    state: { a: 24, b: 36, etap: 3 }
  - title: Względnie pierwsze
    text: '$8 = 2^3$ i $15 = 3 \cdot 5$ nie mają wspólnego klocka. $\text{NWD}(8, 15) = 1$, a NWW to iloczyn: $120$.'
    state: { a: 8, b: 15, etap: 3 }
parts:
  - id: rozklad-a
    name: Rozkład pierwszej liczby
    text: Klocki pierwsze, z których zbudowana jest pierwsza liczba.
  - id: rozklad-b
    name: Rozkład drugiej liczby
    text: Klocki drugiej liczby – te same czynniki stoją pod spodem.
  - id: pary
    name: Wspólne kolumny
    text: Klocek, który występuje w obu rozkładach.
  - id: nwd
    name: NWD
    text: Iloczyn tylko wspólnych klocków.
  - id: nww
    name: NWW
    text: Iloczyn wszystkich kolumn – najmniejszy zestaw, który mieści oba rozkłady.
```

Zrozum, **dlaczego** ten sposób działa na klockach pierwszych:

1. **NWD (część wspólna pudełek)**: spójrz na rozkłady $36$ i $48$:
   - $36 = \mathbf{2} \cdot \mathbf{2} \cdot \mathbf{3} \cdot 3$
   - $48 = \mathbf{2} \cdot \mathbf{2} \cdot 2 \cdot 2 \cdot \mathbf{3}$

   Aby liczba dzieliła jednocześnie $36$ i $48$, może używać **tylko tych klocków pierwszych, które występują w obu rozkładach naraz**! Mamy wspólne dwie dwójki i jedną trójkę. Wymnażamy wspólną część:

   $$
   \text{NWD}(36, 48) = 2 \cdot 2 \cdot 3 = 12
   $$

2. **NWW (najmniejsze pudełko mieszczące oba zestawy)**: spójrz na rozkłady $12$ i $18$:
   - $12 = 2 \cdot 2 \cdot 3$
   - $18 = 2 \cdot 3 \cdot 3$

   Szukamy najmniejszej liczby, której rozkład zawiera w sobie cały zestaw dla $12$ ORAZ cały zestaw dla $18$:
   - Bierzemy najpierw **cały rozkład pierwszej liczby**: $2 \cdot 2 \cdot 3$ (to już gwarantuje podzielność przez $12$).
   - Zaglądamy do drugiej liczby ($2 \cdot 3 \cdot 3$): jedną dwójkę i jedną trójkę już mamy w naszym pudełku! Brakuje tylko **jednej dodatkowej trójki** – więc dopisujemy tylko ją!

   $$
   \text{NWW}(12, 18) = (2 \cdot 2 \cdot 3) \cdot 3 = 36
   $$

```derivation
title: Przykład – Wyznaczamy NWD i NWW liczb 24 i 36 krok po kroku
steps:
  - label: 'Krok 1 – Rozkładamy obie liczby na czynniki pierwsze'
    eq: '\begin{aligned} 24 &= \mathbf{2} \cdot \mathbf{2} \cdot 2 \cdot \mathbf{3} \\ 36 &= \mathbf{2} \cdot \mathbf{2} \cdot \mathbf{3} \cdot 3 \end{aligned}'
    op: 'Wybieramy wspólne pary czynników (jeden za jeden)'
    why: 'W obu rozkładach powtarzają się dwie dwójki i jedna trójka – tylko z nich zbudujemy wspólny dzielnik.'
  - label: 'Krok 2 – Obliczamy NWD jako iloczyn wspólnych czynników'
    eq: '\text{NWD}(24, 36) = 2 \cdot 2 \cdot 3 = 12'
    op: 'Do całej liczby $24$ domnażamy niezakreślone czynniki z $36$'
    why: 'Cała liczba $24$ ma już wspólne klocki; z rozkładu $36$ brakuje tylko jednej dodatkowej trójki.'
  - label: 'Krok 3 – Obliczamy NWW'
    eq: '\text{NWW}(24, 36) = 24 \cdot 3 = 72'
result: 'Otrzymujemy **$\text{NWD}(24, 36) = 12$** oraz **$\text{NWW}(24, 36) = 72$**.'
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
  - Dla $12$ i $18$: $\text{NWD} = 6$ i $\text{NWW} = 36$, więc $6 \cdot 36 = 216$ – dokładnie tyle samo, co $12 \cdot 18 = 216$!
  - Dla $24$ i $36$: $\text{NWD} = 12$ i $\text{NWW} = 72$, więc $12 \cdot 72 = 864$ – dokładnie tyle samo, co $24 \cdot 36 = 864$!

  Dla każdych dwóch dodatnich liczb naturalnych $a$ i $b$ zachodzi piękny wzór:

  $$
  \text{NWD}(a, b) \cdot \text{NWW}(a, b) = a \cdot b
  $$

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
steps:
  - label: 'Krok 1 – Rozkładamy $30$ i $42$ na czynniki pierwsze'
    eq: '\begin{aligned} 30 &= \mathbf{2} \cdot \mathbf{3} \cdot 5 \\ 42 &= \mathbf{2} \cdot \mathbf{3} \cdot 7 \end{aligned}'
    op: 'Mnożymy wspólne czynniki pierwsze ($2$ i $3$)'
    why: 'Największa liczba identycznych paczek to największy wspólny dzielnik liczb $30$ i $42$.'
  - label: 'Krok 2 – Liczba paczek'
    eq: '\text{NWD}(30, 42) = 2 \cdot 3 = 6'
    op: 'Dzielimy liczbę jabłek i mandarynek przez $6$ paczek'
    why: 'W ten sposób sprawdzimy, po ile sztuk każdego owocu trafi do jednej paczki.'
  - label: 'Krok 3 – Zawartość jednej paczki'
    eq: '30 : 6 = 5, \qquad 42 : 6 = 7'
result: 'Powstanie **$6$ identycznych paczek**. W każdej paczce znajdzie się **$5$ jabłek** i **$7$ mandarynek**.'
```

```reveal
title: Zadanie 2 – lampki na choince (NWW)
prompt: 'Na szkolnej choince dwa łańcuchy lampek błysnęły razem dokładnie o godzinie **16:00**. Czerwone lampki migają co **8 sekund**, a złote co **14 sekund**. Po ilu sekundach znów błysną razem? Ile razy błysną razem w ciągu pierwszych **3 minut** (nie licząc startu o 16:00)?'
hint: 'Wyznacz $\text{NWW}(8, 14)$, a potem przelicz $3$ minuty na sekundy ($180$ s) i sprawdź, ile razy zmieści się w nich wynik.'
steps:
  - label: 'Krok 1 – Rozkładamy $8$ i $14$ na czynniki pierwsze'
    eq: '\begin{aligned} 8 &= \mathbf{2} \cdot 2 \cdot 2 \\ 14 &= \mathbf{2} \cdot 7 \end{aligned}'
    op: 'Bierzemy całą ósemkę i domnażamy brakującą siódemkę'
    why: 'W rozkładzie $8$ mamy już dwójkę z liczby $14$, więc do NWW dokładamy tylko czynnik $7$.'
  - label: 'Krok 2 – Czas do kolejnego wspólnego błysku'
    eq: '\text{NWW}(8, 14) = 8 \cdot 7 = 56'
    note: 'Lampki błyskają razem dokładnie co $56\text{ sekund}$.'
    op: 'Przeliczamy $3$ minuty na sekundy i wypisujemy wielokrotności $56$'
    why: 'Musimy mieć tę samą jednostkę czasu (sekundy), żeby policzyć, ile wspólnych błysków zmieści się w $3$ minutach.'
  - label: 'Krok 3 – Wspólne błyski w ciągu $3\text{ min} = 180\text{ s}$'
    eq: '\begin{aligned} 1 \cdot 56 &= 56\text{ s} \\ 2 \cdot 56 &= 112\text{ s} \\ 3 \cdot 56 &= 168\text{ s} \end{aligned}'
    note: 'Czwarty wspólny błysk przypada dopiero po $4 \cdot 56 = 224\text{ s} > 180\text{ s}$.'
result: 'Lampki błysną razem znów po **$56$ sekundach**. W ciągu pierwszych $3$ minut błysną wspólnie **$3$ razy** (po $56\text{ s}$, $112\text{ s}$ i $168\text{ s}$).'
```

```reveal
title: Zadanie 3 – podwójne wyzwanie ze sprawdzeniem
prompt: 'Wyznacz $\text{NWD}(42, 60)$ oraz $\text{NWW}(42, 60)$ za pomocą rozkładu na czynniki pierwsze. Na koniec sprawdź wynik za pomocą równości $\text{NWD}(a, b) \cdot \text{NWW}(a, b) = a \cdot b$.'
hint: 'Rozłóż $42 = 2 \cdot 3 \cdot 7$ oraz $60 = 2 \cdot 2 \cdot 3 \cdot 5$.'
steps:
  - label: 'Krok 1 – Rozkłady na czynniki pierwsze'
    eq: '\begin{aligned} 42 &= \mathbf{2} \cdot \mathbf{3} \cdot 7 \\ 60 &= \mathbf{2} \cdot 2 \cdot \mathbf{3} \cdot 5 \end{aligned}'
    op: 'Mnożymy wspólne czynniki ($2$ i $3$), aby otrzymać NWD'
    why: 'Wspólny dzielnik może korzystać tylko z czynników obecnych w obu rozkładach.'
  - label: 'Krok 2 – Obliczamy NWD'
    eq: '\text{NWD}(42, 60) = 2 \cdot 3 = 6'
    op: 'Do całej liczby $60$ dopisujemy niezakreśloną siódemkę z $42$'
    why: 'Liczba $60$ zawiera już dwójkę i trójkę z liczby $42$ – do NWW brakuje jej tylko czynnika $7$.'
  - label: 'Krok 3 – Obliczamy NWW'
    eq: '\text{NWW}(42, 60) = 60 \cdot 7 = 420'
    op: 'Sprawdzamy wynik wzorem $\text{NWD} \cdot \text{NWW} = a \cdot b$'
    why: 'Jeśli oba iloczyny wyjdą identyczne, mamy pewność, że w rachunkach nie ma błędu.'
  - label: 'Krok 4 – Sprawdzenie obu iloczynów'
    eq: '6 \cdot 420 = 2520, \qquad 42 \cdot 60 = 2520'
result: 'Otrzymujemy **$\text{NWD}(42, 60) = 6$** oraz **$\text{NWW}(42, 60) = 420$**. Sprawdzenie ($2520 = 2520$) potwierdza wynik!'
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
    explanation: |
      Rozkładamy obie liczby na czynniki pierwsze:

      $$
      28 = 2 \cdot 2 \cdot 7, \qquad 42 = 2 \cdot 3 \cdot 7
      $$

      Mnożymy wspólne czynniki:

      $$
      \text{NWD}(28, 42) = 2 \cdot 7 = 14
      $$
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
    explanation: |
      Rozkładamy obie liczby na czynniki pierwsze:

      $$
      15 = 3 \cdot 5, \qquad 20 = 2 \cdot 2 \cdot 5
      $$

      Do całej liczby $20$ domnażamy brakującą trójkę z $15$:

      $$
      \text{NWW}(15, 20) = 20 \cdot 3 = 60
      $$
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
        feedback: 'Sprawdź $\text{NWW}(12, 16)$: do $16$ dopisujemy brakującą trójkę z $12$, więc $\text{NWW} = 16 \cdot 3 = 48$ minut!'
    explanation: |
      Wyznaczamy najmniejszą wspólną wielokrotność liczb $12$ i $16$:

      $$
      \text{NWW}(12, 16) = 48\text{ min}
      $$

      Dodajemy $48$ minut do godziny $7{:}15$ w dwóch wygodnych krokach:

      $$
      7{:}15 + 45\text{ min} = 8{:}00
      $$

      $$
      8{:}00 + 3\text{ min} = 8{:}03
      $$

      Oba tramwaje odjadą razem ponownie o **$8{:}03$**.
```

## Podsumowanie

- **$\text{NWD}(a, b)$** (największy wspólny dzielnik) służy do **dzielenia, cięcia i pakowania** na największe równe części bez reszty; z rozkładu bierzemy **wspólne** czynniki pierwsze.
- **$\text{NWW}(a, b)$** (najmniejsza wspólna wielokrotność) służy do **spotkań powtarzających się zdarzeń** (autobusy, lampki, pełne paczki); bierzemy całą pierwszą liczbę i domnażamy tylko brakujące czynniki z drugiej.
- Jeśli $a$ dzieli $b$, to $\text{NWD}(a, b) = a$ oraz $\text{NWW}(a, b) = b$.
- Liczby o $\text{NWD}(a, b) = 1$ nazywamy **względnie pierwszymi** – wtedy $\text{NWW}(a, b) = a \cdot b$.
- Zawsze możesz sprawdzić wynik równością $\text{NWD}(a, b) \cdot \text{NWW}(a, b) = a \cdot b$.
