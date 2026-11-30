---
title: Mnożenie ułamków zwykłych i liczb mieszanych
requirements: ["kl4-6.1.27"]
minutes: 45
status: szkic
goals:
  - pomnożysz ułamek przez liczbę naturalną oraz dwa ułamki zwykłe, rozumiejąc model siatki prostokąta,
  - skrócisz ułamki przed mnożeniem (w pionie i na krzyż), by rachunki były krótkie i proste,
  - pomnożysz liczby mieszane, zamieniając je najpierw na ułamki niewłaściwe.
keywords: [mnożenie ułamków, siatka prostokąta, skracanie przed mnożeniem, liczby mieszane]
---

## Trzy kubki kakao – ułamek razy liczba naturalna

Zosia przygotowała kakao dla siebie i dwóch braci. Do każdego z **3 kubków** nalała po **$\frac{2}{5}$ litra** napoju. Ile litrów kakao przygotowała łącznie?

Mnożenie przez liczbę naturalną to po prostu skrócony zapis powtarzanego dodawania:

```derivation
title: Trzy kubki kakao – ułamek razy liczba naturalna
steps:
  - label: 'Krok 1 – Zapisujemy mnożenie jako dodawanie trzech porcji'
    eq: '3 \cdot \frac{2}{5} = \frac{2}{5} + \frac{2}{5} + \frac{2}{5}'
    op: 'Dodajemy liczniki, a mianownik $5$ przepisujemy bez zmian'
    why: 'Wszystkie porcje to piąte części litra, więc zmienia się tylko ich liczba.'
  - label: 'Krok 2 – Mnożymy liczbę naturalną z licznikiem'
    eq: '\frac{3 \cdot 2}{5} = \frac{6}{5}'
    op: 'Wyłączamy całość z ułamka niewłaściwego'
    why: 'W sześciu piątych mieści się jeden pełny litr ($\frac{5}{5}$) i zostaje $\frac{1}{5}$ litra.'
  - label: 'Krok 3 – Wynik w postaci liczby mieszanej'
    eq: '\frac{6}{5} = 1\frac{1}{5}'
result: 'Zosia przygotowała łącznie **$1\frac{1}{5}$ litra** kakao.'
```

Zauważ, że mnożymy liczbę naturalną **tylko z licznikiem**, a mianownik zostaje bez zmian – przecież wielkość piątej części litra się nie zmienia, rośnie tylko liczba porcji! (Możesz też zapisać $3 = \frac{3}{1}$ – za chwilę zobaczysz, że wszystko układa się w jedną wspólną regułę.)

## Ułamek z ułamka – tajemnica grządki Antka

A co znaczy pomnożyć **dwa ułamki**, na przykład $\frac{2}{3} \cdot \frac{3}{4}$? Wyobraź sobie prostokątną grządkę ogrodową Antka!

Antek obsiał warzywami **$\frac{3}{4}$** całej swojej grządki. Następnie na **$\frac{2}{3}$** tej warzywnej części posiał rzodkiewki. Jaką część **całej** grządki zajmują rzodkiewki? Odkryj to krok po kroku na siatce prostokąta!

```scene
model: matematyka/siatka-mnozenia-ulamkow
title: Grządka Antka – siatka mnożenia
caption: Pionowe paski to pierwszy ułamek, poziome pasy – drugi. Podwójnie zamalowane kratki to iloczyn.
height: 460
params: { tryb: iloczyn, pierwszy: poziom }
controls:
  - { id: a, label: Pionowo – zamalowane paski, type: slider, min: 0, max: 10, value: 3 }
  - { id: b, label: Pionowo – wszystkie paski, type: slider, min: 1, max: 10, value: 4 }
  - { id: c, label: Poziomo – wybrane pasy, type: slider, min: 0, max: 10, value: 2 }
  - { id: d, label: Poziomo – wszystkie pasy, type: slider, min: 1, max: 10, value: 3 }
  - { id: etap, label: Etap, type: slider, min: 0, max: 3, value: 3 }
steps:
  - title: Część warzywna
    text: 'Cała grządka to kwadrat. Tniemy go **pionowo** na 4 równe paski i zamalowujemy 3. To część warzywna: $\frac{3}{4}$ grządki.'
    state: { a: 3, b: 4, c: 2, d: 3, etap: 0 }
  - title: Cięcia w poprzek
    text: 'Tniemy cały kwadrat **poziomo** na 3 równe pasy. Grządka rozpada się na $3 \cdot 4 = 12$ jednakowych kratek.'
    state: { a: 3, b: 4, c: 2, d: 3, etap: 1 }
  - title: Rzodkiewki
    text: 'Rzodkiewki zajmują $\frac{2}{3}$ części warzywnej: bierzemy 2 z 3 poziomych pasów, ale liczymy tylko w zielonych kolumnach. Tam kratki są zamalowane **podwójnie**.'
    state: { a: 3, b: 4, c: 2, d: 3, etap: 2 }
  - title: Liczymy kratki
    text: 'Podwójnie zamalowane kratki tworzą prostokąt $3 \times 2$, czyli $2 \cdot 3 = 6$ kratek. Wszystkich kratek jest $3 \cdot 4 = 12$. Zatem $\frac{2}{3} \cdot \frac{3}{4} = \frac{6}{12} = \frac{1}{2}$.'
    state: { a: 3, b: 4, c: 2, d: 3, etap: 3 }
    focus: iloczyn
  - title: Liczniki i mianowniki
    text: 'Liczniki mówią, ile kratek wybrano ($2 \cdot 3$), a mianowniki – ile kratek ma cała grządka ($3 \cdot 4$). Dlatego mnożymy licznik przez licznik i mianownik przez mianownik.'
    state: { a: 3, b: 4, c: 2, d: 3, etap: 3 }
  - title: Inny przykład
    text: '$\frac{2}{3} \cdot \frac{9}{10}$: 9 z 10 pionowych pasków, a z nich 2 z 3 poziomych pasów. Wybranych kratek jest $2 \cdot 9 = 18$, wszystkich $3 \cdot 10 = 30$, więc wynik to $\frac{18}{30} = \frac{3}{5}$.'
    state: { a: 9, b: 10, c: 2, d: 3, etap: 3 }
parts:
  - id: calosc
    name: Cała grządka
    text: 'Kwadrat to **jedna całość**. Liczba wszystkich kratek w kwadracie to iloczyn mianowników.'
  - id: kolumny
    name: Pionowe paski
    text: 'Pierwszy ułamek: na ile pasków tniemy kwadrat (mianownik) i ile z nich zamalowujemy (licznik).'
  - id: wiersze
    name: Poziome pasy
    text: 'Drugi ułamek: tniemy w poprzek i bierzemy część pasów – tylko z tego, co już zamalowane.'
  - id: iloczyn
    name: Podwójnie zamalowane kratki
    text: 'Część wspólna obu zamalowań to **iloczyn**. Liczba tych kratek to iloczyn liczników.'
  - id: zapis
    name: Zapis
    text: 'Licznik razy licznik, mianownik razy mianownik – a na końcu skracamy, jeśli się da.'
```

```steps
title: Model siatki – dlaczego mnożymy licznik z licznikiem, a mianownik z mianownikiem?
steps:
  - icon: 🟩
    text: 'Narysuj całą grządkę jako prostokąt. Podziel ją **pionowo na 4 równe paski** i zamaluj **3** z nich na jasnozielono. To część warzywna ($\frac{3}{4}$ grządki).'
  - icon: ✂️
    text: 'Teraz przetnij cały prostokąt **poziomo na 3 równe pasy**. Zobacz, co powstało: cała grządka podzieliła się na siatkę **$3 \cdot 4 = 12$** jednakowych małych kratek!'
  - icon: 🥕
    text: 'Rzodkiewki zajmują $\frac{2}{3}$ z zielonej części. Wybierz więc **2 z 3 poziomych pasów**, ale tylko w obrębie 3 zielonych kolumn.'
  - icon: 🔢
    text: 'Policz podwójnie zaznaczone kratki z rzodkiewkami: tworzą prostokąt o szerokości **3** i wysokości **2**, czyli dokładnie **$2 \cdot 3 = 6$** kratek z **12** wszystkich!'
  - title: Odkrycie!
    text: 'Rzodkiewki zajmują $\frac{2 \cdot 3}{3 \cdot 4} = \frac{6}{12}$ całej grządki, czyli po skróceniu $\frac{1}{2}$! Mianowniki tworzą **liczbę wszystkich kratek siatki**, a liczniki **liczbę wybranych kratek**!'
done: Genialne – teraz widać dlaczego!
```

Sprawdź ten wynik w laboratorium: cała grządka rozpadła się na $12$ kratek, a rzodkiewki zajęły dokładnie tyle, ile wynosi $\frac{2}{3} \cdot \frac{3}{4}$!

```fraction
title: Laboratorium – wynik mnożenia 2/3 · 3/4
task: 'Siatka grządki Antka ma 12 równych kratek. Zamaluj kratki zajęte przez rzodkiewki ($\frac{2}{3} \cdot \frac{3}{4}$). Jaką część całości tworzą po skróceniu?'
denominator: 12
shape: bar
lockDenominator: true
target:
  numerator: 1
  denominator: 2
```

```callout
kind: zapamietaj
title: Reguła mnożenia ułamków zwykłych
text: 'Aby pomnożyć dwa ułamki zwykłe, mnożymy **licznik przez licznik** i **mianownik przez mianownik**: $\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}$. Przy mnożeniu **NIE sprowadzamy** ułamków do wspólnego mianownika!'
```

## Skracanie przed mnożeniem – koniec z wielkimi liczbami!

Spójrz na iloczyn $\frac{8}{15} \cdot \frac{5}{12}$. Gdyby od razu pomnożyć górę i dół, wyszłoby $\frac{40}{180}$ – spore liczby do skracania. Da się o wiele sprytniej!

Ponieważ mnożenie jest **przemienne**, w zapisie $\frac{8 \cdot 5}{15 \cdot 12}$ możesz zamienić czynniki w mianowniku miejscami: $\frac{8 \cdot 5}{12 \cdot 15} = \frac{8}{12} \cdot \frac{5}{15}$. A teraz każdy ułamek skracasz osobno! W praktyce nawet nie przepisujemy czynników – po prostu **skracamy dowolny licznik z dowolnym mianownikiem** jeszcze przed mnożeniem (czyli w pionie lub „na krzyż”!).

```derivation
title: Przykład 1 – Skracanie przed mnożeniem
intro: 'Obliczamy $\frac{8}{15} \cdot \frac{5}{12}$, skracając liczby jeszcze przed mnożeniem.'
steps:
  - label: 'Krok 1 – Szukamy par do skrócenia na krzyż'
    eq: '\frac{8}{15} \cdot \frac{5}{12}'
    op: 'Dzielimy $8$ i $12$ przez $4$ (zostają $2$ i $3$) oraz $5$ i $15$ przez $5$ (zostają $1$ i $3$)'
    why: 'Skracanie przed mnożeniem pozwala pracować na malutkich liczbach zamiast na $\frac{40}{180}$.'
  - label: 'Krok 2 – Zapisujemy skrócony iloczyn'
    eq: '\frac{2}{3} \cdot \frac{1}{3}'
    op: 'Mnożymy licznik przez licznik i mianownik przez mianownik'
    why: 'Nie ma już wspólnych dzielników, więc mnożenie da od razu postać nieskracalną.'
  - label: 'Krok 3 – Wynik końcowy'
    eq: '\frac{2 \cdot 1}{3 \cdot 3} = \frac{2}{9}'
result: 'Krótko, czysto i od razu nieskracalnie: **$\frac{2}{9}$**!'
```

## Mnożenie liczb mieszanych

A jak pomnożyć $2\frac{1}{2} \cdot 1\frac{1}{3}$? Tu obowiązuje jedna żelazna zasada: **przed mnożeniem ZAWSZE zamieniamy liczby mieszane na ułamki niewłaściwe!**

```derivation
title: Przykład 2 – Mnożenie liczb mieszanych
steps:
  - label: 'Krok 1 – Zamieniamy obie liczby mieszane na ułamki niewłaściwe'
    text: 'Zamieniamy $2\frac{1}{2} = \frac{5}{2}$ oraz $1\frac{1}{3} = \frac{4}{3}$.'
    eq: '2\frac{1}{2} \cdot 1\frac{1}{3} = \frac{5}{2} \cdot \frac{4}{3}'
    op: 'Skracamy $4$ i $2$ przez $2$ (zostają $2$ i $1$)'
    why: 'Zawsze sprawdzamy skracanie przed mnożeniem – tutaj $4$ w liczniku i $2$ w mianowniku dzielą się przez $2$.'
  - label: 'Krok 2 – Mnożymy po skróceniu'
    eq: '\frac{5 \cdot 2}{1 \cdot 3} = \frac{10}{3}'
    op: 'Wyłączamy całości z ułamka niewłaściwego'
    why: 'W dziesięciu trzecich mieszczą się $3$ całe jedynki ($\frac{9}{3}$) i zostaje $\frac{1}{3}$.'
  - label: 'Krok 3 – Zapis w postaci liczby mieszanej'
    eq: '\frac{10}{3} = 3\frac{1}{3}'
result: 'Wynik mnożenia to **$3\frac{1}{3}$**.'
```

Liczby mieszane też da się pokazać na siatce – wtedy prostokąt jest większy niż jeden kwadrat.

```scene
model: matematyka/siatka-mnozenia-ulamkow
title: Prostokąt 2½ na 1½
caption: Grube linie oddzielają całe kwadraty 1 × 1. Przełącznik „Osobne mnożenie” pokazuje, co gubi błędny sposób.
height: 460
params: { tryb: iloczyn, pierwszy: pion, a: 5, b: 2, c: 3, d: 2, etap: 3 }
controls:
  - { id: pulapka, label: Osobne mnożenie, type: toggle, value: false }
steps:
  - title: Boki prostokąta
    text: 'Szerokość to $2\frac{1}{2} = \frac{5}{2}$, czyli 5 połówek. Zamalowujemy 5 pionowych pasków po pół kwadratu.'
    state: { etap: 0, pulapka: false }
  - title: Wysokość
    text: 'Wysokość to $1\frac{1}{2} = \frac{3}{2}$, czyli 3 poziome pasy po pół kwadratu. Każdy kwadrat 1 × 1 ma teraz $2 \cdot 2 = 4$ kratki.'
    state: { etap: 2, pulapka: false }
  - title: Pole prostokąta
    text: 'Podwójnie zamalowanych kratek jest $5 \cdot 3 = 15$, a każda to $\frac{1}{4}$ kwadratu. Zatem $\frac{5}{2} \cdot \frac{3}{2} = \frac{15}{4} = 3\frac{3}{4}$.'
    state: { etap: 3, pulapka: false }
  - title: Co gubi osobne mnożenie?
    text: 'Osobno: całości $2 \cdot 1 = 2$ (dwa kwadraty) i ułamki $\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$ (jedna kratka w rogu). Wychodzi $2\frac{1}{4}$ – a dwa boczne paski, zaznaczone na różowo, zostały pominięte.'
    state: { etap: 3, pulapka: true }
parts:
  - id: calosc
    name: Kwadraty 1 × 1
    text: 'Grube linie oddzielają całe kwadraty. Każdy kwadrat to $1$, a w nim $4$ kratki po $\frac{1}{4}$.'
  - id: iloczyn
    name: Pole prostokąta
    text: 'Podwójnie zamalowane kratki: $15$ kratek po $\frac{1}{4}$, czyli $3\frac{3}{4}$.'
  - id: pulapka
    name: Zgubione paski
    text: 'Pasek $2 \cdot \frac{1}{2}$ i pasek $\frac{1}{2} \cdot 1$ – razem $1\frac{1}{2}$. Tyle brakuje w „osobnym mnożeniu”: $2\frac{1}{4} + 1\frac{1}{2} = 3\frac{3}{4}$.'
```

```callout
kind: uwaga
title: Dlaczego NIE wolno mnożyć osobno całości i osobno ułamków?
text: 'Sprawdź to na prostym przykładzie: $2\frac{1}{2} \cdot 1\frac{1}{2}$. Gdyby pomnożyć całości ($2 \cdot 1 = 2$) i ułamki ($\frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}$), wyszłoby $2\frac{1}{4}$. Ale zaraz – przecież $2\frac{1}{2}$ mnożymy przez liczbę **większą od 1**, więc wynik musi być większy niż $2\frac{1}{2}$! Na prostokącie o bokach $2\frac{1}{2}$ i $1\frac{1}{2}$ takie „osobne mnożenie” gubi dwa całe boczne paski! Poprawny wynik liczymy przez ułamki niewłaściwe: $\frac{5}{2} \cdot \frac{3}{2} = \frac{15}{4}$, czyli po wyłączeniu całości $3\frac{3}{4}$.'
```

## Połącz w pary

```match
title: Połącz iloczyn z jego najprostszym wynikiem
pairs:
  - { left: '$4 \cdot \frac{3}{8}$', right: '$1\frac{1}{2}$' }
  - { left: '$\frac{2}{3} \cdot \frac{9}{10}$', right: '$\frac{3}{5}$' }
  - { left: '$\frac{5}{6} \cdot \frac{4}{15}$', right: '$\frac{2}{9}$' }
  - { left: '$1\frac{1}{2} \cdot \frac{4}{9}$', right: '$\frac{2}{3}$' }
  - { left: '$2\frac{1}{4} \cdot 1\frac{1}{3}$', right: '$3$' }
```

## Sprawdź się

```quiz
title: Mnożenie ułamków zwykłych
questions:
  - question: 'Ile wynosi $\frac{3}{5} \cdot \frac{10}{9}$?'
    options:
      - text: '$\frac{2}{3}$'
        correct: true
      - text: '$\frac{13}{14}$'
        feedback: 'Tu mnożymy, a nie dodajemy! Pomnóż liczniki i mianowniki (najpierw skróć na krzyż).'
      - text: '$\frac{3}{2}$'
        feedback: 'Sprawdź skracanie: $10 : 5 = 2$ zostaje w liczniku, a $9 : 3 = 3$ w mianowniku.'
      - text: '$\frac{27}{50}$'
    explanation: |
      Skracamy na krzyż: $3$ z $9$ przez $3$ (zostają $1$ i $3$) oraz $10$ z $5$ przez $5$ (zostają $2$ i $1$):

      $$
      \frac{3}{5} \cdot \frac{10}{9} = \frac{1 \cdot 2}{1 \cdot 3}
      $$

      Mnożymy liczniki i mianowniki:

      $$
      \frac{1 \cdot 2}{1 \cdot 3} = \frac{2}{3}
      $$
  - question: 'Oblicz $6 \cdot \frac{5}{8}$ i zapisz wynik najprościej.'
    options:
      - text: '$3\frac{3}{4}$'
        correct: true
      - text: '$\frac{30}{48}$'
        feedback: 'Liczbę naturalną mnożymy tylko z licznikiem ($6 = \frac{6}{1}$), nie z mianownikiem!'
      - text: '$6\frac{5}{8}$'
        feedback: '$6\frac{5}{8}$ to $6 + \frac{5}{8}$, a my mamy mnożenie $6 \cdot \frac{5}{8}$.'
      - text: '$3\frac{1}{4}$'
    explanation: |
      Skracamy $6$ i $8$ przez $2$ (zostają $3$ i $4$):

      $$
      6 \cdot \frac{5}{8} = 3 \cdot \frac{5}{4}
      $$

      Mnożymy liczbę naturalną przez licznik:

      $$
      3 \cdot \frac{5}{4} = \frac{15}{4}
      $$

      Wyłączamy całości:

      $$
      \frac{15}{4} = 3\frac{3}{4}
      $$
  - question: 'Ile wynosi iloczyn $1\frac{2}{3} \cdot 2\frac{1}{10}$?'
    options:
      - text: '$3\frac{1}{2}$'
        correct: true
      - text: '$2\frac{1}{15}$'
        feedback: 'Nie wolno mnożyć osobno całości i ułamków – najpierw zamień na ułamki niewłaściwe!'
      - text: '$3\frac{1}{5}$'
      - text: '$2\frac{1}{2}$'
    explanation: |
      Zamieniamy obie liczby mieszane na ułamki niewłaściwe:

      $$
      1\frac{2}{3} \cdot 2\frac{1}{10} = \frac{5}{3} \cdot \frac{21}{10}
      $$

      Skracamy $5$ z $10$ (zostają $1$ i $2$) oraz $21$ z $3$ (zostają $7$ i $1$):

      $$
      \frac{1 \cdot 7}{1 \cdot 2} = \frac{7}{2}
      $$

      Wyłączamy całości:

      $$
      \frac{7}{2} = 3\frac{1}{2}
      $$
  - question: 'Na blasze zostało $\frac{4}{5}$ szarlotki. Filip zjadł $\frac{1}{2}$ tego, co zostało. Jaką część całej blachy szarlotki zjadł Filip?'
    options:
      - text: '$\frac{2}{5}$'
        correct: true
      - text: '$\frac{3}{10}$'
        feedback: 'Policz $\frac{1}{2} \cdot \frac{4}{5}$, a nie $\frac{4}{5} - \frac{1}{2}$! Filip zjadł połowę z reszty, nie połowę całej blachy.'
      - text: '$\frac{4}{5}$'
      - text: '$\frac{5}{7}$'
    explanation: 'Połowa z $\frac{4}{5}$ to $\frac{1}{2} \cdot \frac{4}{5} = \frac{2}{5}$ całej blachy.'
  - question: 'Zosia zapisała: $2\frac{1}{3} \cdot 1\frac{1}{2} = 2\frac{1}{6}$, mnożąc osobno całości i osobno ułamki. Jaki jest poprawny wynik tego działania?'
    options:
      - text: '$3\frac{1}{2}$'
        correct: true
      - text: '$2\frac{1}{6}$'
        feedback: 'Wynik $2\frac{1}{6}$ jest mniejszy od $2\frac{1}{3}$, mimo że mnożymy przez liczbę większą od $1$!'
      - text: '$3\frac{1}{6}$'
      - text: '$3\frac{5}{6}$'
    explanation: |
      Zamieniamy obie liczby mieszane na ułamki niewłaściwe:

      $$
      2\frac{1}{3} \cdot 1\frac{1}{2} = \frac{7}{3} \cdot \frac{3}{2}
      $$

      Skracamy trójki i mnożymy:

      $$
      \frac{7}{3} \cdot \frac{3}{2} = \frac{7}{2}
      $$

      Wyłączamy całości:

      $$
      \frac{7}{2} = 3\frac{1}{2}
      $$
```

```reveal
title: Zadanie 1 – skracaj przed mnożeniem!
prompt: |-
  Oblicz, pamiętając o skracaniu przed mnożeniem:  
  a) $\frac{9}{14} \cdot \frac{7}{12}$  
  b) $15 \cdot \frac{4}{25}$  
  c) $2\frac{2}{5} \cdot 1\frac{7}{8}$  
  d) $\frac{3}{4} \cdot \frac{8}{9} \cdot \frac{3}{2}$
hint: 'W podpunkcie d) możesz skracać dowolny z trzech liczników z dowolnym z trzech mianowników!'
steps:
  - label: 'Podpunkt a) – Skracamy na krzyż przed mnożeniem'
    eq: '\frac{9}{14} \cdot \frac{7}{12}'
    op: 'Dzielimy $9$ i $12$ przez $3$ ($3$ i $4$) oraz $7$ i $14$ przez $7$ ($1$ i $2$)'
    why: 'Po skróceniu dostajemy od razu najmniejsze możliwe liczby do pomnożenia.'
  - eq: '\frac{3 \cdot 1}{2 \cdot 4} = \frac{3}{8}'
  - label: 'Podpunkt b) – Skracamy $15$ i $25$ przez $5$'
    eq: '15 \cdot \frac{4}{25} = \frac{3 \cdot 4}{5}'
    op: 'Mnożymy licznik i wyłączamy całości'
    why: 'Iloczyn $3 \cdot 4 = 12$ daje ułamek niewłaściwy $\frac{12}{5}$, więc wyłączamy $2$ całości.'
  - eq: '\frac{12}{5} = 2\frac{2}{5}'
  - label: 'Podpunkt c) – Zamieniamy liczby mieszane na ułamki niewłaściwe'
    eq: '2\frac{2}{5} \cdot 1\frac{7}{8} = \frac{12}{5} \cdot \frac{15}{8}'
    op: 'Skracamy $12$ z $8$ przez $4$ ($3$ i $2$) oraz $15$ z $5$ przez $5$ ($3$ i $1$)'
    why: 'Zamiast mnożyć duże liczby $12 \cdot 15$, skracamy je na krzyż.'
  - eq: '\frac{3 \cdot 3}{1 \cdot 2} = \frac{9}{2}'
    op: 'Wyłączamy całości z ułamka niewłaściwego'
    why: 'W dziewięciu połówkach mieszczą się $4$ całości i zostaje $\frac{1}{2}$.'
  - eq: '\frac{9}{2} = 4\frac{1}{2}'
  - label: 'Podpunkt d) – Skracamy w iloczynie trzech ułamków'
    eq: '\frac{3}{4} \cdot \frac{8}{9} \cdot \frac{3}{2}'
    op: 'Skracamy $3 \cdot 3 = 9$ z $9$ w mianowniku oraz $8$ z $4 \cdot 2 = 8$'
    why: 'W liczniku i w mianowniku stoją dokładnie te same iloczyny ($72$ na górze i $72$ na dole).'
  - eq: '\frac{1 \cdot 1 \cdot 1}{1 \cdot 1 \cdot 1} = 1'
result: 'Wyniki: a) **$\frac{3}{8}$**, b) **$2\frac{2}{5}$**, c) **$4\frac{1}{2}$**, d) **$1$**.'
```

```reveal
title: Zadanie 2 – pole prostokątnego ogródka
prompt: 'Prostokątna grządka ma długość $3\frac{1}{2}\text{ m}$ i szerokość $2\frac{2}{7}\text{ m}$. Oblicz jej pole w metrach kwadratowych.'
hint: 'Pole prostokąta to iloczyn długości jego boków. Zamień obie liczby mieszane na ułamki niewłaściwe i poszukaj skracania!'
steps:
  - label: 'Krok 1 – Zapisujemy wzór na pole prostokąta'
    eq: 'P = 3\frac{1}{2} \cdot 2\frac{2}{7}'
    op: 'Zamieniamy obie liczby mieszane na ułamki niewłaściwe'
    why: 'Przed mnożeniem liczb mieszanych zawsze przechodzimy na ułamki niewłaściwe ($3\frac{1}{2} = \frac{7}{2}$ i $2\frac{2}{7} = \frac{16}{7}$).'
  - label: 'Krok 2 – Mnożenie ułamków niewłaściwych'
    eq: 'P = \frac{7}{2} \cdot \frac{16}{7}'
    op: 'Skracamy siódemki przez $7$ oraz $16$ i $2$ przez $2$'
    why: 'Wszystko pięknie się skraca na krzyż i mianowniki znikają!'
  - label: 'Krok 3 – Obliczamy pole'
    eq: 'P = \frac{1 \cdot 8}{1 \cdot 1} = 8'
result: 'Pole prostokątnej grządki wynosi dokładnie **$8\text{ m}^2$**.'
```

```reveal
title: Zadanie 3 – czy mnożenie zawsze powiększa?
prompt: 'W młodszych klasach mnożenie kojarzyło się z tym, że wynik rośnie. Sprawdź oba iloczyny: $6 \cdot \frac{1}{2}$ oraz $6 \cdot 1\frac{1}{2}$. Kiedy pomnożenie liczby dodatniej przez ułamek daje wynik **mniejszy** od tej liczby, a kiedy **większy**?'
hint: 'Porównaj ułamek, przez który mnożysz, z liczbą $1$.'
steps:
  - label: 'Iloczyn 1 – Mnożenie przez ułamek mniejszy od $1$'
    eq: '6 \cdot \frac{1}{2} = 3'
    note: 'Wynik $3$ jest **mniejszy** od $6$, ponieważ bierzemy tylko połowę szóstki.'
  - label: 'Iloczyn 2 – Mnożenie przez liczbę większą od $1$'
    text: 'Zamieniamy $1\frac{1}{2}$ na ułamek niewłaściwy $\frac{3}{2}$.'
    eq: '6 \cdot 1\frac{1}{2} = 6 \cdot \frac{3}{2}'
    op: 'Skracamy $6$ i $2$ przez $2$, a potem mnożymy $3 \cdot 3$'
    why: 'Po skróceniu mianownik znika i zostaje proste mnożenie liczb naturalnych.'
  - eq: '3 \cdot 3 = 9'
    note: 'Wynik $9$ jest **większy** od $6$, bo bierzemy całą szóstkę i jeszcze jej połowę!'
result: 'Gdy mnożymy liczbę dodatnią przez **ułamek właściwy** (mniejszy od $1$), wynik jest **mniejszy**. Gdy mnożymy przez liczbę **większą od $1$**, wynik jest **większy**.'
```

## Podsumowanie

- Model siatki prostokąta pokazuje, **dlaczego** $\frac{a}{b} \cdot \frac{c}{d} = \frac{a \cdot c}{b \cdot d}$: mianowniki dają liczbę wszystkich kratek, a liczniki liczbę wybranych kratek.
- Przy mnożeniu **nie sprowadzamy** ułamków do wspólnego mianownika!
- Przed wykonaniem mnożenia warto **skrócić** dowolny licznik z dowolnym mianownikiem.
- Mnożąc **liczby mieszane**, zawsze najpierw zamieniamy je na ułamki niewłaściwe.
