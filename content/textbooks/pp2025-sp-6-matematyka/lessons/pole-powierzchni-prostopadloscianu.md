---
title: 'Pole powierzchni prostopadłościanu i sześcianu w praktyce'
requirements: ["kl4-6.XI.6", "kl4-6.XI.4"]
minutes: 45
status: szkic
goals:
  - 'obliczysz pole powierzchni całkowitej prostopadłościanu i sześcianu ze wzoru i za pomocą siatki,'
  - 'rozwiążesz praktyczne zadania z życia, w których brakuje jednej lub dwóch ścian (akwarium, pokój, otwarte pudełko),'
  - 'dopasujesz jednostki krawędzi przed liczeniem oraz przeliczysz pole powierzchni między $\text{cm}^2$, $\text{dm}^2$ i $\text{m}^2$,'
  - 'wyznaczysz długość krawędzi sześcianu, znając jego pole powierzchni.'
keywords: [pole powierzchni, prostopadłościan, sześcian, ściany boczne, remont pokoju, akwarium, jednostki pola]
---

## Ile papieru na prezent i ile farby na ściany pokoju?

Chcesz zapakować grę planszową w papier ozdobny i sprawdzasz, czy wystarczy Ci arkusza. Kilka dni później rodzice planują odmalowanie Twojego pokoju i muszą obliczyć, ile litrów farby kupić w sklepie budowlanym. Nikt przecież nie maluje podłogi farbą ścienną ani nie zamalowuje okna!

W obu tych codziennych sytuacjach liczymy **pole powierzchni prostopadłościanu** – czyli łączne pole wszystkich ścian (albo tylko tych, które faktycznie malujemy, oklejamy czy sklejamy ze szkła).

## Pole powierzchni całkowitej – trzy pary bliźniaczych ścian

```scene
model: matematyka/pudelko-powierzchnia
title: Pudełko 10 cm × 6 cm × 4 cm na płasko
caption: Rozkładaj pudełko suwakiem i zmieniaj wymiary. Te same kolory to jednakowe ściany – i ten sam kolor w rachunku obok.
height: 460
controls:
  - { id: rozloz, label: Rozłóż pudełko, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: a, label: Długość, type: slider, min: 2, max: 12, step: 1, value: 10, unit: cm }
  - { id: b, label: Szerokość, type: slider, min: 2, max: 10, step: 1, value: 6, unit: cm }
  - { id: c, label: Wysokość, type: slider, min: 2, max: 10, step: 1, value: 4, unit: cm }
steps:
  - title: Zamknięte pudełko
    text: 'Pudełko ma krawędzie $10\ \text{cm}$, $6\ \text{cm}$ i $4\ \text{cm}$. Ile kartonu trzeba na wszystkie ściany?'
    state: { rozloz: 0, wieczko: true, szescian: false, a: 10, b: 6, c: 4 }
  - title: Sześć prostokątów
    text: Rozcinamy pudełko wzdłuż krawędzi i kładziemy płasko. Sześć prostokątów w trzech kolorach – trzy pary bliźniaczych ścian.
    state: { rozloz: 100, wieczko: true, szescian: false, a: 10, b: 6, c: 4 }
  - title: Dół i góra
    text: 'Dwa prostokąty $10\ \text{cm} \times 6\ \text{cm}$: $2 \cdot 60 = 120\ \text{cm}^2$.'
    focus: podstawy
    state: { rozloz: 100, wieczko: true, szescian: false, a: 10, b: 6, c: 4 }
  - title: Przód i tył
    text: 'Dwa prostokąty $10\ \text{cm} \times 4\ \text{cm}$: $2 \cdot 40 = 80\ \text{cm}^2$.'
    focus: przod-tyl
    state: { rozloz: 100, wieczko: true, szescian: false, a: 10, b: 6, c: 4 }
  - title: Dwa boki
    text: 'Dwa prostokąty $6\ \text{cm} \times 4\ \text{cm}$: $2 \cdot 24 = 48\ \text{cm}^2$.'
    focus: boki
    state: { rozloz: 100, wieczko: true, szescian: false, a: 10, b: 6, c: 4 }
  - title: Całe pole
    text: '$120 + 80 + 48 = 248\ \text{cm}^2$ – tyle samo co $2 \cdot (60 + 40 + 24)$.'
    state: { rozloz: 100, wieczko: true, szescian: false, a: 10, b: 6, c: 4 }
  - title: Sześcian
    text: 'Sześcian o krawędzi $5\ \text{cm}$ ma sześć jednakowych kwadratów: $6 \cdot 5 \cdot 5 = 6 \cdot 25 = 150\ \text{cm}^2$.'
    state: { rozloz: 100, wieczko: true, szescian: true, a: 5 }
  - title: Twoja kolej
    text: Zmieniaj wymiary suwakami. Najpierw policz pole w myślach parami ścian, a potem rozłóż pudełko i sprawdź.
    state: { rozloz: 0, wieczko: true, szescian: false, a: 10, b: 6, c: 4 }
parts:
  - id: podstawy
    name: Dół i góra
    text: 'Dwa jednakowe prostokąty $a \times b$ – razem $2ab$.'
  - id: przod-tyl
    name: Przód i tył
    text: 'Dwa jednakowe prostokąty $a \times c$ – razem $2ac$.'
  - id: boki
    name: Lewy i prawy bok
    text: 'Dwa jednakowe prostokąty $b \times c$ – razem $2bc$.'
  - id: wymiary
    name: Wymiary
    text: Długość, szerokość i wysokość pudełka. Przed liczeniem muszą być w tej samej jednostce.
```

Jeśli rozłożysz zamknięty prostopadłościan o krawędziach $a$, $b$, $c$ na siatkę, zobaczysz sześć prostokątów – ale wystarczy policzyć tylko **trzy** z nich, bo każdy występuje w parze:
- dno i pokrywa: $2$ prostokąty o polu $a \cdot b$,
- przód i tył: $2$ prostokąty o polu $a \cdot c$,
- lewa i prawa ściana: $2$ prostokąty o polu $b \cdot c$.

```callout
kind: definicja
title: Pole powierzchni całkowitej prostopadłościanu i sześcianu
text: |-
  **Pole powierzchni całkowitej** ($P_c$) bryły to suma pól wszystkich jej ścian (czyli pole całej jej siatki):

  - dla **prostopadłościanu** o krawędziach $a, b, c$:

  $$
  P_c = 2ab + 2ac + 2bc = 2(ab + ac + bc)
  $$

  - dla **sześcianu** o krawędzi $a$ (wszystkie $6$ ścian to kwadraty o polu $a^2$):

  $$
  P_c = 6a^2
  $$
```

```derivation
title: 'Przykład 1 – zamknięte pudełko'
intro: 'Obliczamy pole powierzchni całkowitej prostopadłościanu o wymiarach $a = 10\ \text{cm}$, $b = 6\ \text{cm}$, $c = 4\ \text{cm}$.'
task: 'P_c = 2 \cdot (ab + ac + bc)'
idea: 'Prostopadłościan ma $6$ ścian, czyli $3$ pary jednakowych prostokątów: dno i górę ($a \cdot b$), przód i tył ($a \cdot c$) oraz dwa boki ($b \cdot c$). Liczymy po jednej ścianie z każdej pary, dodajemy i mnożymy przez $2$.'
steps:
  - text: 'Pole dna, przodu i boku:'
    eq: '\begin{aligned} ab &= 10 \cdot 6 = 60\ \text{cm}^2 \\ ac &= 10 \cdot 4 = 40\ \text{cm}^2 \\ bc &= 6 \cdot 4 = 24\ \text{cm}^2 \end{aligned}'
    op: 'Wstawiamy pola trzech ścian do wzoru'
    why: 'Każda z tych ścian występuje w zamkniętym pudełku dokładnie dwa razy – stąd mnożenie przez $2$.'
  - eq: 'P_c = 2 \cdot (60 + 40 + 24)'
    op: 'Najpierw nawias: $60 + 40 + 24 = 124$'
  - eq: 'P_c = 2 \cdot 124'
    op: 'Mnożymy przez $2$'
final: 'P_c = 248\ \text{cm}^2'
```

```derivation
title: 'Przykład 2 – drewniana kostka'
intro: 'Obliczamy pole powierzchni całkowitej sześcianu o krawędzi $a = 5\ \text{cm}$.'
task: 'P_c = 6 \cdot a^2'
idea: 'Sześcian ma $6$ jednakowych kwadratowych ścian. Pole jednej ściany to $a \cdot a = a^2$, a pole całej powierzchni – sześć razy tyle.'
steps:
  - eq: 'P_c = 6 \cdot 5^2'
    op: 'Najpierw potęga: $5^2 = 25$'
    why: 'Potęgowanie wykonujemy przed mnożeniem. $5^2 = 5 \cdot 5 = 25\ \text{cm}^2$ to pole jednej ściany.'
  - eq: 'P_c = 6 \cdot 25'
    op: 'Mnożymy przez $6$'
final: 'P_c = 150\ \text{cm}^2'
```

## W życiu często nie liczymy wszystkich 6 ścian!

Zanim mechanicznie wpiszesz liczby do wzoru $2ab + 2ac + 2bc$, **przeczytaj uważnie treść zadania** i wyobraź sobie prawdziwy przedmiot!

| Sytuacja z życia | Ile ścian liczymy? | Co dokładnie dodajemy? |
|---|---|---|
| Zamknięte pudełko / kostka | $6$ ścian | $2ab + 2ac + 2bc$ |
| Akwarium bez pokrywy / otwarty karton | $5$ ścian (bez góry!) | dno $ab$ + cztery ściany boczne $2ac + 2bc$ |
| Malowanie ścian i sufitu pokoju | $5$ ścian minus okna i drzwi! | sufit $ab$ + cztery ściany $2ac + 2bc$ − okna i drzwi |
| Komin, tunel, opaska papierowa na pudełko | $4$ ściany (bez dna i góry!) | same ściany boczne $2ac + 2bc$ |

**Przykład 3 – malowanie pokoju krok po kroku:**
Pokój ma długość $5\ \text{m}$, szerokość $4\ \text{m}$ i wysokość $2{,}5\ \text{m}$. Trzeba pomalować **cztery ściany i sufit**, pomijając okno oraz drzwi o łącznej powierzchni $4\ \text{m}^2$. Jedna puszka farby wystarcza na pomalowanie $25\ \text{m}^2$. Ile puszek farby należy kupić?

```scene
model: matematyka/pudelko-powierzchnia
title: Pokój 5 m × 4 m × 2,5 m
caption: Model pokazuje pokój jak pudełko bez jednej ściany – odwrócone do góry dnem, więc jego dno to sufit, a brakuje podłogi.
height: 450
params: { a: 5, b: 4, c: 2.5, jednostka: m }
controls:
  - { id: rozloz, label: Rozłóż ściany, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: wieczko, label: Szósta ściana (podłoga), type: toggle, value: false }
steps:
  - title: Pokój jak pudełko
    text: Malujemy sufit i cztery ściany, ale nie podłogę. Liczymy więc tylko pięć ścian prostopadłościanu.
    state: { rozloz: 0, wieczko: false }
  - title: Sufit
    text: 'Rozkładamy ściany. Sufit to prostokąt $5\ \text{m} \times 4\ \text{m}$ – liczymy go raz: $20\ \text{m}^2$.'
    focus: podstawy
    state: { rozloz: 100, wieczko: false }
  - title: Dwie dłuższe ściany
    text: '$2 \cdot (5 \cdot 2{,}5) = 25\ \text{m}^2$.'
    focus: przod-tyl
    state: { rozloz: 100, wieczko: false }
  - title: Dwie krótsze ściany
    text: '$2 \cdot (4 \cdot 2{,}5) = 20\ \text{m}^2$.'
    focus: boki
    state: { rozloz: 100, wieczko: false }
  - title: Razem pięć ścian
    text: '$20 + 25 + 20 = 65\ \text{m}^2$. Okno i drzwi odejmiemy w planie poniżej. Gdyby liczyć też podłogę, doszłoby jeszcze $20\ \text{m}^2$ – sprawdź przełącznikiem.'
    state: { rozloz: 100, wieczko: false }
parts:
  - id: podstawy
    name: Sufit
    text: 'Prostokąt $5\ \text{m} \times 4\ \text{m}$. Podłogi nie malujemy, więc ta para liczy się tylko raz.'
  - id: przod-tyl
    name: Dłuższe ściany
    text: 'Dwa prostokąty $5\ \text{m} \times 2{,}5\ \text{m}$.'
  - id: boki
    name: Krótsze ściany
    text: 'Dwa prostokąty $4\ \text{m} \times 2{,}5\ \text{m}$.'
```

```steps
title: Plan malowania pokoju 5 m × 4 m × 2,5 m
steps:
  - icon: '⬜'
    title: 'Policz pole sufitu (podłogi nie malujemy!)'
    text: 'Sufit to prostokąt $5\ \text{m} \times 4\ \text{m}$: $P_{\text{sufitu}} = 5 \cdot 4 = 20\ \text{m}^2$.'
  - icon: '🧱'
    title: 'Policz pola czterech ścian bocznych'
    text: 'Dwie dłuższe ściany mają po $5 \cdot 2{,}5 = 12{,}5\ \text{m}^2$, czyli razem $2 \cdot 12{,}5 = 25\ \text{m}^2$. Dwie krótsze mają po $4 \cdot 2{,}5 = 10\ \text{m}^2$, czyli razem $2 \cdot 10 = 20\ \text{m}^2$. Łącznie ściany boczne: $25 + 20 = 45\ \text{m}^2$.'
  - icon: '🪟'
    title: 'Odejmij okna i drzwi'
    text: 'Łącznie sufit i ściany to $20 + 45 = 65\ \text{m}^2$. Po odjęciu okna i drzwi zostaje $65 - 4 = 61\ \text{m}^2$ do pomalowania.'
  - icon: '🪣'
    title: 'Dobierz liczbę pełnych puszek farby'
    text: 'Dwie puszki starczą na $2 \cdot 25 = 50\ \text{m}^2$ (za mało!), a trzy puszki na $3 \cdot 25 = 75\ \text{m}^2$. Trzeba kupić **$3$ puszki** farby (i trochę zostanie na poprawki).'
done: Pokój policzony bez straty ani jednej kropli farby!
```

```callout
kind: uwaga
title: Najpierw zamień krawędzie na tę samą jednostkę!
text: |-
  Jeśli w zadaniu jedna krawędź ma $2\ \text{dm}$, a pozostałe $15\ \text{cm}$ i $10\ \text{cm}$, **nigdy** nie mnóż bezpośrednio $2 \cdot 15$! Zamień najpierw wszystkie długości na jedną jednostkę (np. $20\ \text{cm}$, $15\ \text{cm}$, $10\ \text{cm}$ albo $2\ \text{dm}$, $1{,}5\ \text{dm}$, $1\ \text{dm}$).

  Pamiętaj też przy zamianie gotowego pola powierzchni: **$1\ \text{dm}^2 = 100\ \text{cm}^2$** oraz **$1\ \text{m}^2 = 100\ \text{dm}^2 = 10\,000\ \text{cm}^2$**!
```

## Poćwicz w praktyce

```match
title: Połącz opis obiektu z odpowiednim wzorem na pole powierzchni (dno ma wymiary a × b, wysokość to c)
pairs:
  - { left: 'Zamknięte pudełko z wieczkiem', right: '$2ab + 2ac + 2bc$' }
  - { left: 'Otwarte akwarium bez pokrywy', right: '$ab + 2ac + 2bc$' }
  - { left: 'Sama powierzchnia boczna (np. tapetowanie 4 ścian pokoju)', right: '$2ac + 2bc$' }
  - { left: 'Zamknięta kostka sześcienna o krawędzi $a$', right: '$6a^2$' }
  - { left: 'Otwarty sześcienny pojemnik na kredki (bez góry)', right: '$5a^2$' }
```

```reveal
title: Zadanie 1 – szklane akwarium bez pokrywy
prompt: 'Akwarium ma kształt prostopadłościanu bez górnej ściany: długość $60\ \text{cm}$, szerokość $30\ \text{cm}$ i wysokość $40\ \text{cm}$. Ile decymetrów kwadratowych szkła zużyto na wykonanie tego akwarium?'
hint: 'Zamień najpierw centymetry na decymetry ($6\ \text{dm}$, $3\ \text{dm}$, $4\ \text{dm}$), a potem policz dno i cztery ściany boczne.'
idea: 'Akwarium nie ma pokrywy, więc szkło to $5$ ścian: dno i dwie pary ścian bocznych. Wymiary zamieniamy od razu na decymetry, bo wynik ma być w $\text{dm}^2$.'
steps:
  - eq: 'a = 6\ \text{dm}, \qquad b = 3\ \text{dm}, \qquad c = 4\ \text{dm}'
    note: '$1\ \text{dm} = 10\ \text{cm}$, więc liczbę centymetrów dzielimy przez $10$.'
    op: 'Liczymy pole dna'
    why: 'Dno liczymy tylko raz – górnej ściany nie ma.'
  - eq: 'P_{\text{dna}} = 6 \cdot 3 = 18\ \text{dm}^2'
    op: 'Teraz dwie pary ścian bocznych'
    why: 'Przód i tył to dwa prostokąty $6\ \text{dm} \times 4\ \text{dm}$, a dwa boki – prostokąty $3\ \text{dm} \times 4\ \text{dm}$.'
  - eq: '\begin{aligned} P_{\text{przód+tył}} &= 2 \cdot (6 \cdot 4) = 48\ \text{dm}^2 \\ P_{\text{boki}} &= 2 \cdot (3 \cdot 4) = 24\ \text{dm}^2 \end{aligned}'
    op: 'Dodajemy pola wszystkich pięciu ścian'
final: 'P = 18 + 48 + 24 = 90\ \text{dm}^2'
result: 'Na wykonanie akwarium zużyto **$90\ \text{dm}^2$** szkła, czyli $9000\ \text{cm}^2$.'
```

```reveal
title: Zadanie 2 – zadanie odwrotne z kostką sześcienną
prompt: 'Na dokładne oklejenie wszystkich sześciu ścian pewnego sześcianu zużyto $294\ \text{cm}^2$ kolorowego papieru. Jaką długość ma krawędź tego sześcianu?'
hint: 'Podziel całe pole przez $6$, aby otrzymać pole jednej kwadratowej ściany, a potem znajdź bok kwadratu.'
idea: 'Wzór $P_c = 6 \cdot a^2$ czytamy od końca: najpierw pole jednej ściany (całe pole dzielimy przez $6$), potem bok kwadratu o tym polu – liczbę, która pomnożona przez siebie daje to pole.'
steps:
  - eq: '6 \cdot a^2 = 294'
    op: 'Dzielimy obie strony przez $6$'
    why: 'Sześć jednakowych ścian ma razem $294\ \text{cm}^2$, więc jedna ściana ma szóstą część tego pola – jak na wadze, gdy obie szalki dzielimy na $6$ równych części.'
  - eq: 'a^2 = 294 : 6 = 49\ \text{cm}^2'
    op: 'Szukamy liczby, która pomnożona przez siebie daje $49$'
    why: '$a^2$ to $a \cdot a$ – pole kwadratu o boku $a$. Z tabliczki mnożenia: $7 \cdot 7 = 49$.'
final: 'a = 7\ \text{cm}'
result: 'Krawędź tego sześcianu ma długość **$7\ \text{cm}$**.'
```

```reveal
title: Zadanie 3 – dwa sklejone sześciany (uwaga na ukryte ściany!)
prompt: 'Sklejono ze sobą jedną ścianą dwa identyczne drewniane sześciany o krawędzi $4\ \text{cm}$, tworząc prostopadłościan. Jakie jest pole powierzchni całkowitej powstałej bryły?'
hint: 'Możesz policzyć wymiary nowego prostopadłościanu ($8\ \text{cm} \times 4\ \text{cm} \times 4\ \text{cm}$) albo policzyć, ile kwadratowych ścianek widać teraz na zewnątrz!'
idea: 'Pole powierzchni to suma pól wszystkich ścian widocznych na zewnątrz. Można je policzyć z wymiarów nowej bryły albo licząc kwadratowe ścianki.'
parts:
  - label: 'Sposób 1 – z wymiarów prostopadłościanu $8\ \text{cm} \times 4\ \text{cm} \times 4\ \text{cm}$'
    idea: 'Dwa sześciany obok siebie tworzą prostopadłościan o długości $4 + 4 = 8\ \text{cm}$. Stosujemy wzór $P_c = 2 \cdot (ab + ac + bc)$.'
    steps:
      - eq: 'P_c = 2 \cdot (8 \cdot 4 + 8 \cdot 4 + 4 \cdot 4)'
        op: 'Najpierw mnożenia w nawiasie'
        why: 'Mnożenie wykonujemy przed dodawaniem: $8 \cdot 4 = 32$ oraz $4 \cdot 4 = 16$.'
      - eq: 'P_c = 2 \cdot (32 + 32 + 16)'
        op: 'Dodajemy liczby w nawiasie'
      - eq: 'P_c = 2 \cdot 80'
        op: 'Mnożymy przez $2$'
        why: 'Każda z trzech policzonych ścian ma swoją parę po przeciwnej stronie bryły.'
    final: 'P_c = 160\ \text{cm}^2'
  - label: 'Sposób 2 (sprytny!) – liczymy widoczne ścianki'
    idea: 'Dwa osobne sześciany mają $6 + 6 = 12$ kwadratowych ścianek. Po sklejeniu dwie ścianki chowają się w środku, więc na zewnątrz zostaje $10$ kwadratów po $4 \cdot 4 = 16\ \text{cm}^2$.'
    final: 'P_c = 10 \cdot 16 = 160\ \text{cm}^2'
result: 'Oba sposoby dają ten sam wynik: pole powierzchni bryły wynosi **$160\ \text{cm}^2$**.'
```

## Sprawdź się

```quiz
title: Pole powierzchni prostopadłościanu i sześcianu
questions:
  - question: 'Ile wynosi pole powierzchni całkowitej sześcianu o krawędzi $6\ \text{cm}$?'
    options:
      - text: '$216\ \text{cm}^2$'
        correct: true
      - text: '$36\ \text{cm}^2$'
        feedback: '$36\ \text{cm}^2$ to pole tylko jednej ściany sześcianu! Pomnóż przez $6$ ścian.'
      - text: '$144\ \text{cm}^2$'
        feedback: 'Sześcian ma $6$ ścian, a nie $4$ ($6 \cdot 36 = 216$).'
      - text: '$72\ \text{cm}^2$'
        feedback: '$72\ \text{cm}$ to suma długości wszystkich $12$ krawędzi, a nie pole powierzchni!'
    explanation: |
      Jedna kwadratowa ściana sześcianu ma pole:

      $$
      6^2 = 36\ \text{cm}^2
      $$

      Wszystkie $6$ ścian daje razem:

      $$
      P_c = 6 \cdot 36 = 216\ \text{cm}^2
      $$
  - question: 'Jakie jest pole powierzchni całkowitej zamkniętego prostopadłościanu o wymiarach $5\ \text{cm} \times 3\ \text{cm} \times 2\ \text{cm}$?'
    options:
      - text: '$62\ \text{cm}^2$'
        correct: true
      - text: '$31\ \text{cm}^2$'
        feedback: '$31\ \text{cm}^2$ to suma pól tylko trzech różnych ścian. Każda ściana występuje w parze – pomnóż przez $2$!'
      - text: '$30\ \text{cm}^2$'
        feedback: '$5 \cdot 3 \cdot 2 = 30$ to objętość (w $\text{cm}^3$), a pytanie dotyczy pola powierzchni!'
      - text: '$52\ \text{cm}^2$'
    explanation: |
      Liczymy osobno pola trzech różnych ścian:

      $$
      5 \cdot 3 = 15\ \text{cm}^2, \qquad 5 \cdot 2 = 10\ \text{cm}^2, \qquad 3 \cdot 2 = 6\ \text{cm}^2
      $$

      Dodajemy te trzy pola:

      $$
      15 + 10 + 6 = 31\ \text{cm}^2
      $$

      Każda ściana występuje w parze, więc mnożymy sumę przez $2$:

      $$
      P_c = 2 \cdot 31 = 62\ \text{cm}^2
      $$
  - question: 'Otwarte od góry kartonowe pudełko (bez wieczka) ma dno o wymiarach $10\ \text{cm}$ na $8\ \text{cm}$ oraz wysokość $5\ \text{cm}$. Ile $\text{cm}^2$ tektury tworzą jego dno i cztery ściany boczne?'
    options:
      - text: '$260\ \text{cm}^2$'
        correct: true
      - text: '$340\ \text{cm}^2$'
        feedback: '$340\ \text{cm}^2$ to pole zamkniętego pudełka z wieczkiem. Pudełko jest otwarte od góry – odejmij jedno wieczko ($80\ \text{cm}^2$)!'
      - text: '$180\ \text{cm}^2$'
        feedback: '$180\ \text{cm}^2$ to same ściany boczne, bez dna!'
      - text: '$400\ \text{cm}^2$'
    explanation: |
      Pole dna wynosi:

      $$
      10 \cdot 8 = 80\ \text{cm}^2
      $$

      Dwie dłuższe ściany boczne mają razem $2 \cdot (10 \cdot 5) = 100\ \text{cm}^2$, a dwie krótsze $2 \cdot (8 \cdot 5) = 80\ \text{cm}^2$, czyli łącznie:

      $$
      100 + 80 = 180\ \text{cm}^2
      $$

      Razem na otwarte pudełko potrzeba:

      $$
      80 + 180 = 260\ \text{cm}^2
      $$
  - question: 'Pole powierzchni całkowitej pewnego sześcianu wynosi $150\ \text{cm}^2$. Jaką długość ma krawędź tego sześcianu?'
    options:
      - text: '$5\ \text{cm}$'
        correct: true
      - text: '$25\ \text{cm}$'
        feedback: '$25\ \text{cm}^2$ to pole jednej ściany kwadratowej. Jaką długość ma bok kwadratu o polu $25\ \text{cm}^2$?'
      - text: '$6\ \text{cm}$'
      - text: '$15\ \text{cm}$'
    explanation: |
      Dzielimy całe pole przez $6$, aby otrzymać pole jednej ściany:

      $$
      a^2 = 150 : 6 = 25\ \text{cm}^2
      $$

      Ponieważ $5 \cdot 5 = 25$, krawędź sześcianu wynosi:

      $$
      a = 5\ \text{cm}
      $$
  - question: 'Prostopadłościan ma wymiary $2\ \text{dm}$, $10\ \text{cm}$ i $10\ \text{cm}$. Ile wynosi jego pole powierzchni całkowitej w decymetrach kwadratowych?'
    options:
      - text: '$10\ \text{dm}^2$'
        correct: true
      - text: '$100\ \text{dm}^2$'
        feedback: 'Zamień najpierw $10\ \text{cm} = 1\ \text{dm}$, więc krawędzie to $2\ \text{dm}$, $1\ \text{dm}$, $1\ \text{dm}$.'
      - text: '$280\ \text{dm}^2$'
        feedback: 'Nie mieszaj decymetrów i centymetrów w jednym wzorze!'
      - text: '$5\ \text{dm}^2$'
        feedback: '$5\ \text{dm}^2$ to suma tylko trzech ścian – pamiętaj o pomnożeniu przez $2$.'
    explanation: |
      Po zamianie $10\ \text{cm} = 1\ \text{dm}$ mamy wymiary $2\ \text{dm} \times 1\ \text{dm} \times 1\ \text{dm}$.

      Suma pól trzech różnych ścian wynosi:

      $$
      2 \cdot 1 + 2 \cdot 1 + 1 \cdot 1 = 5\ \text{dm}^2
      $$

      Mnożymy przez $2$, aby policzyć wszystkie sześć ścian:

      $$
      P_c = 2 \cdot 5 = 10\ \text{dm}^2
      $$
```

## Podsumowanie

- **Pole powierzchni całkowitej prostopadłościanu** o krawędziach $a, b, c$ to suma pól wszystkich sześciu ścian: **$P_c = 2ab + 2ac + 2bc = 2(ab + ac + bc)$**.
- **Pole powierzchni całkowitej sześcianu** o krawędzi $a$ wynosi **$P_c = 6a^2$**.
- W zadaniach praktycznych (akwarium, otwarte pudło, malowanie pokoju) zawsze sprawdź, które ściany faktycznie liczymy i czy trzeba odjąć okna lub drzwi.
- Zanim policzysz pole, zamień wszystkie krawędzie na tę samą jednostkę, a gotowe pola przeliczaj z mnożnikiem $100$ (np. $1\ \text{dm}^2 = 100\ \text{cm}^2$).
