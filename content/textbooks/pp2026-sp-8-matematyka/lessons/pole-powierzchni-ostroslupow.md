---
title: "Pole powierzchni ostrosłupów prawidłowych"
requirements: ["kl7-8.3.14", "kl7-8.3.13"]
minutes: 45
status: szkic
goals:
  - 'zrozumiesz i zastosujesz wzór P_c = P_p + P_b na podstawie siatki ostrosłupa,'
  - 'obliczysz pole powierzchni ostrosłupa prawidłowego czworokątnego i trójkątnego po wcześniejszym wyznaczeniu hb z twierdzenia Pitagorasa,'
  - 'wyprowadzisz i zastosujesz szybki wzór na pole powierzchni czworościanu foremnego oraz rozwiążesz zadania praktyczne (np. pole dachu).'
keywords: [pole powierzchni ostrosłupa, pole boczne ostrosłupa, siatka ostrosłupa, wysokość ściany bocznej, czworościan foremny, pole dachu]
---

## Otwarty kwiat – siatka ostrosłupa

Wyobraź sobie, że musisz pokryć blachodachówką czterospadowy dach zabytkowej wieży albo wyciąć z brystolu ozdobną piramidkę na prezent. Ile materiału potrzeba? Podobnie jak w graniastosłupach, rozcinamy ostrosłup wzdłuż krawędzi bocznych i rozkładamy ściany płasko na stole.

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Rozetnij i rozłóż – siatka ostrosłupa
caption: 'Suwak rozkłada ściany boczne na płasko, a widok przechodzi do widoku z góry. Podstawa jest błękitna, ściany boczne fioletowe.'
height: 460
params: { a: 6, H: 5, pokaz: '', litery: false }
controls:
  - { id: rozloz, label: Rozłóż siatkę, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
  - id: n
    label: Podstawa
    type: choice
    value: '4'
    options:
      - { value: '3', label: trójkąt }
      - { value: '4', label: kwadrat }
      - { value: '6', label: sześciokąt }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 30, unit: '°' }
steps:
  - title: Ostrosłup przed rozcięciem
    text: 'Ostrosłup prawidłowy czworokątny. Rozetniemy go wzdłuż **krawędzi bocznych** – tych, które schodzą się w wierzchołku.'
    state: { n: '4', rozloz: 0, obrot: 30, pokaz: '' }
  - title: Ściany się odchylają
    text: 'Każda ściana boczna obraca się wokół swojej krawędzi podstawy – jak płatek kwiatu.'
    state: { n: '4', rozloz: 55, obrot: 30, pokaz: '' }
  - title: Otwarty kwiat
    text: 'Na płasko: **jedna** podstawa w środku i przy każdym jej boku jeden trójkąt równoramienny.'
    state: { n: '4', rozloz: 100, obrot: 0, pokaz: '' }
  - title: Która wysokość leży na siatce?
    text: 'Wysokością trójkąta jest fioletowe $h_b$ – wysokość **ściany bocznej**. Wysokości bryły $H$ na siatce w ogóle nie ma, bo biegła wewnątrz.'
    state: { n: '4', rozloz: 100, obrot: 0, pokaz: 'hb' }
  - title: Inna podstawa, ten sam pomysł
    text: 'Trójkąt w podstawie daje 3 płatki, sześciokąt – 6. Zawsze $n$ jednakowych trójkątów o podstawie $a$ i wysokości $h_b$.'
    state: { n: '6', rozloz: 100, obrot: 0, pokaz: 'hb' }
parts:
  - id: podstawa
    name: Podstawa
    text: 'Wielokąt foremny. Ostrosłup ma tylko **jedną** podstawę – jej pole to $P_p$.'
  - id: sciany-boczne
    name: Ściany boczne
    text: 'Przystające trójkąty równoramienne o podstawie $a$ i wysokości $h_b$. Jest ich tyle, ile boków ma podstawa.'
  - id: wysokosc-sciany
    name: Wysokość ściany bocznej
    text: 'Odcinek $SM$ – leży **na ścianie bocznej** i spada pod kątem prostym na środek $M$ krawędzi podstawy. To z nią liczymy pole boczne.'
```

Co powstaje? **Gwiazda przypominająca otwarty kwiat!** W samym środku leży **jedna** podstawa (wielokąt foremny), a do każdego jej boku przyklejony jest jeden **trójkąt równoramienny** – ściana boczna o podstawie $a$ i wysokości $h_b$.

```text
                    /\
                   /  \
                  / hb \
                 /  |   \
            /\  +--------+  /\
           /  \/|        |\/  \
          /   / |   Pp   | \   \
          \   \ |  a x a | /   /
           \  /\|        |/\  /
            \/  +--------+  \/
                 \  |   /
                  \ hb /
                   \  /
                    \/
```

## Uniwersalny wzór na pole powierzchni ostrosłupa

Ponieważ ostrosłup ma **tylko jedną podstawę** (w przeciwieństwie do graniastosłupa, który ma dwie!), a wszystkie $n$ ścian bocznych ostrosłupa prawidłowego to przystające trójkąty o podstawie $a$ i wysokości $h_b$, dostajemy przejrzysty wzór:

```callout
kind: definicja
title: Pole powierzchni ostrosłupa prawidłowego
text: 'Pole powierzchni całkowitej ostrosłupa prawidłowego to suma pola jego **jednej podstawy** i pola powierzchni bocznej: **$P_c = P_p + P_b$**, gdzie **$P_b = n \cdot \frac{a \cdot h_b}{2}$** ($n$ to liczba boków podstawy, $a$ to krawędź podstawy, a $h_b$ to wysokość ściany bocznej).'
```

```callout
kind: uwaga
title: Najczęstsza pułapka! Nigdy nie wstawiaj H ani k do wzoru na Pb!
text: 'Do obliczenia pola trójkątnej ściany bocznej potrzebna jest wyłącznie **wysokość ściany bocznej $h_b$**! Jeśli zadanie podaje wysokość bryły $H$ albo krawędź boczną $k$, musisz **najpierw wyznaczyć $h_b$ z twierdzenia Pitagorasa** (z Trójkąta 1 lub Trójkąta 3), a dopiero potem policzyć pole ścian bocznych!'
```

Zobacz porównanie wzorów dla najczęściej spotykanych ostrosłupów prawidłowych o krawędzi podstawy $a$:

| ostrosłup prawidłowy | pole podstawy $P_p$ | pole boczne $P_b$ | uwaga szczególna |
|---|---|---|---|
| trójkątny ($n = 3$) | $\dfrac{a^2\sqrt{3}}{4}$ | $3 \cdot \dfrac{a \cdot h_b}{2}$ | $h_b$ liczymy na ścianie: $\sqrt{k^2 - (\frac{a}{2})^2}$ |
| czworościan foremny | $\dfrac{a^2\sqrt{3}}{4}$ | $3 \cdot \dfrac{a^2\sqrt{3}}{4}$ | wszystkie $4$ ściany identyczne → **$P_c = a^2\sqrt{3}$**! |
| czworokątny ($n = 4$) | $a^2$ | $4 \cdot \dfrac{a \cdot h_b}{2} = 2a h_b$ | $h_b = \sqrt{H^2 + (\frac{a}{2})^2} = \sqrt{k^2 - (\frac{a}{2})^2}$ |
| sześciokątny ($n = 6$) | $6 \cdot \dfrac{a^2\sqrt{3}}{4} = \dfrac{3a^2\sqrt{3}}{2}$ | $6 \cdot \dfrac{a \cdot h_b}{2} = 3a h_b$ | $6$ identycznych trójkątów bocznych |

## Cztery wzorcowe przykłady krok po kroku

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: 'Od H do hb, od hb do pola'
caption: 'Liczby z Przykładu 1: $a = 12\ \text{cm}$, $H = 8\ \text{cm}$. Obróć bryłę (przeciągnij ją albo użyj suwaka) i rozłóż ją na siatkę.'
height: 480
params: { a: 12, H: 8, jedn: cm, pokaz: 'H,hb', licz: pole }
controls:
  - { id: rozloz, label: Rozłóż siatkę, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 30, unit: '°' }
steps:
  - title: Do pola potrzebne jest hb
    text: 'Znamy $H$, ale ściana boczna ma wysokość $h_b$. Trójkąt 1: przyprostokątne $H = 8$ i $\frac{a}{2} = 6$.'
    state: { rozloz: 0, obrot: 60, trojkat: 1, pokaz: 'H,hb' }
  - title: Rozkładamy siatkę
    text: 'Jeden kwadrat i cztery trójkąty o podstawie $12$ i wysokości $h_b = 10$.'
    state: { rozloz: 100, obrot: 0, trojkat: 0, pokaz: 'hb', licz: brak }
  - title: Pole podstawy
    text: 'Błękitny kwadrat o boku $a$.'
    state: { rozloz: 100, obrot: 0, trojkat: 0, pokaz: 'hb', licz: pole, etap: 1 }
  - title: Pole boczne
    text: 'Cztery fioletowe trójkąty, każdy o polu $\frac{12 \cdot 10}{2} = 60$.'
    state: { rozloz: 100, obrot: 0, trojkat: 0, pokaz: 'hb', licz: pole, etap: 2 }
  - title: Pole całkowite
    text: 'Dodajemy **jedną** podstawę i cztery ściany boczne.'
    state: { rozloz: 100, obrot: 0, trojkat: 0, pokaz: 'hb', licz: pole, etap: 3 }
  - title: Złóż z powrotem
    text: 'Siatka zamyka się w ostrosłup. Pole powierzchni się nie zmienia – to ta sama kartka.'
    state: { rozloz: 0, obrot: 30, trojkat: 0, pokaz: 'H,hb', licz: pole, etap: 3 }
parts:
  - id: podstawa
    name: Podstawa
    text: 'Wielokąt foremny. Ostrosłup ma tylko **jedną** podstawę – jej pole to $P_p$.'
  - id: sciany-boczne
    name: Ściany boczne
    text: 'Przystające trójkąty równoramienne o podstawie $a$ i wysokości $h_b$. Jest ich tyle, ile boków ma podstawa.'
  - id: wysokosc-sciany
    name: Wysokość ściany bocznej
    text: 'Odcinek $SM$ – leży **na ścianie bocznej** i spada pod kątem prostym na środek $M$ krawędzi podstawy. To z nią liczymy pole boczne.'
  - id: wysokosc
    name: Wysokość ostrosłupa H
    text: 'Odcinek $SO$ – biegnie **wewnątrz** bryły, prostopadle do podstawy, i spada na jej środek $O$. To z nią liczymy objętość.'
  - id: obliczenia
    name: Rachunek
    text: 'Liczby policzone z wymiarów tej bryły. Długości z pierwiastkiem są zapisane dokładnie i w przybliżeniu.'
```

```derivation
title: 'Przykład 1 – ostrosłup prawidłowy czworokątny (dane a i H)'
intro: 'Krawędź podstawy $a = 12\ \text{cm}$, wysokość bryły $H = 8\ \text{cm}$. Obliczamy pole powierzchni całkowitej.'
idea: 'Ostrosłup ma jedną podstawę, więc $P_c = P_p + P_b$. Ściany boczne to trójkąty o podstawie $a$ i wysokości $h_b$ – a tej wysokości nie znamy. Najpierw wyznaczymy ją z twierdzenia Pitagorasa, potem policzymy pola.'
parts:
  - label: 'a) Wysokość ściany bocznej'
    task: 'h_b^2 = H^2 + \left(\frac{a}{2}\right)^2'
    idea: 'W środku bryły jest trójkąt prostokątny (Trójkąt 1): wysokość $H$ stoi pionowo nad środkiem podstawy, a od jej spodu do środka krawędzi jest pół boku, $\frac{a}{2} = 6\ \text{cm}$. Wysokość ściany $h_b$ łączy wierzchołek ze środkiem krawędzi – leży naprzeciw kąta prostego, więc jest przeciwprostokątną.'
    steps:
      - eq: 'h_b^2 = 8^2 + 6^2'
        op: 'Liczymy kwadraty i dodajemy'
      - eq: 'h_b^2 = 64 + 36 = 100'
        op: 'Szukamy dodatniej liczby, której kwadrat to $100$'
        why: '$10 \cdot 10 = 100$, a długość jest dodatnia. To podwojona trójka pitagorejska $3, 4, 5$: $6, 8, 10$.'
      - eq: 'h_b = 10\ \text{cm}'
    final: 'h_b = 10\ \text{cm}'
  - label: 'b) Pole powierzchni bocznej'
    task: 'P_b = 4 \cdot \frac{a \cdot h_b}{2}'
    idea: 'Cztery jednakowe trójkątne ściany. Pole trójkąta to połowa iloczynu podstawy i wysokości – tu podstawa $a = 12\ \text{cm}$ i wysokość ściany $h_b = 10\ \text{cm}$ (nie $H$!).'
    final: 'P_b = 4 \cdot \frac{12 \cdot 10}{2} = 4 \cdot 60 = 240\ \text{cm}^2'
  - label: 'c) Pole powierzchni całkowitej'
    task: 'P_c = P_p + P_b'
    idea: 'Podstawa to kwadrat o boku $12\ \text{cm}$, więc $P_p = 12^2$. Ostrosłup ma tylko jedną podstawę – nie mnożymy jej przez $2$ jak w graniastosłupie.'
    final: 'P_c = 12^2 + 240 = 144 + 240 = 384\ \text{cm}^2'
result: 'Pole powierzchni całkowitej tego ostrosłupa wynosi **$384\ \text{cm}^2$**.'
```

```derivation
title: 'Przykład 2 – ostrosłup prawidłowy czworokątny (dane a i k)'
intro: 'Krawędź podstawy $a = 10\ \text{cm}$, krawędź boczna $k = 13\ \text{cm}$. Obliczamy pole powierzchni całkowitej.'
idea: '$P_c = P_p + P_b$. Do pola ścian potrzebna jest ich wysokość $h_b$ – tym razem wyznaczymy ją z trójkąta prostokątnego na ścianie bocznej (Trójkąt 3), bo znamy krawędź boczną $k$.'
parts:
  - label: 'a) Wysokość ściany bocznej'
    task: 'h_b^2 = k^2 - \left(\frac{a}{2}\right)^2'
    idea: 'Ściana boczna to trójkąt równoramienny o ramionach $k = 13\ \text{cm}$. Jego wysokość $h_b$ dzieli podstawę na połowy po $\frac{a}{2} = 5\ \text{cm}$ i tworzy z ramieniem trójkąt prostokątny: ramię $k$ jest przeciwprostokątną, a $h_b$ – przyprostokątną. Dlatego od kwadratu $k$ odejmujemy kwadrat połowy podstawy.'
    steps:
      - eq: 'h_b^2 = 13^2 - 5^2'
        op: 'Liczymy kwadraty i odejmujemy'
      - eq: 'h_b^2 = 169 - 25 = 144'
        op: 'Szukamy dodatniej liczby, której kwadrat to $144$'
        why: '$12 \cdot 12 = 144$ – to trójka pitagorejska $5, 12, 13$. Długość jest dodatnia.'
      - eq: 'h_b = 12\ \text{cm}'
    final: 'h_b = 12\ \text{cm}'
  - label: 'b) Pole powierzchni bocznej'
    task: 'P_b = 4 \cdot \frac{a \cdot h_b}{2}'
    idea: 'Cztery jednakowe trójkątne ściany o podstawie $a = 10\ \text{cm}$ i wysokości $h_b = 12\ \text{cm}$; pole trójkąta to połowa iloczynu podstawy i wysokości.'
    final: 'P_b = 4 \cdot \frac{10 \cdot 12}{2} = 4 \cdot 60 = 240\ \text{cm}^2'
  - label: 'c) Pole powierzchni całkowitej'
    task: 'P_c = P_p + P_b'
    idea: 'Jedna kwadratowa podstawa o boku $10\ \text{cm}$ i pole boczne z punktu b).'
    final: 'P_c = 10^2 + 240 = 100 + 240 = 340\ \text{cm}^2'
result: 'Pole powierzchni całkowitej ostrosłupa wynosi **$340\ \text{cm}^2$**.'
```

```derivation
title: 'Przykład 3 – ostrosłup prawidłowy trójkątny'
intro: 'Krawędź podstawy $a = 6\ \text{cm}$, krawędź boczna $k = 5\ \text{cm}$. Obliczamy pole powierzchni całkowitej.'
idea: '$P_c = P_p + P_b$. Podstawa to trójkąt równoboczny, a ściany boczne – trzy jednakowe trójkąty równoramienne, których wysokość $h_b$ wyznaczymy z twierdzenia Pitagorasa.'
parts:
  - label: 'a) Pole podstawy'
    task: 'P_p = \frac{a^2\sqrt{3}}{4}'
    idea: 'Pole trójkąta równobocznego to połowa iloczynu boku $a$ i wysokości $\frac{a\sqrt{3}}{2}$, czyli $\frac{a^2\sqrt{3}}{4}$.'
    steps:
      - eq: 'P_p = \frac{6^2\sqrt{3}}{4}'
        op: 'Liczymy $6^2 = 36$ i dzielimy przez $4$'
        why: 'Do kwadratu podnosimy tylko bok, nie $\sqrt{3}$. Potem $36 : 4 = 9$, a $\sqrt{3}$ zostaje jako czynnik.'
      - eq: 'P_p = \frac{36\sqrt{3}}{4} = 9\sqrt{3}\ \text{cm}^2'
    final: 'P_p = 9\sqrt{3}\ \text{cm}^2'
  - label: 'b) Wysokość ściany bocznej'
    task: 'h_b^2 = k^2 - \left(\frac{a}{2}\right)^2'
    idea: 'Ściana boczna to trójkąt równoramienny o podstawie $6\ \text{cm}$ i ramionach $5\ \text{cm}$. Jego wysokość dzieli podstawę na połowy po $3\ \text{cm}$; ramię jest przeciwprostokątną, a $h_b$ – przyprostokątną.'
    steps:
      - eq: 'h_b^2 = 5^2 - 3^2'
        op: 'Liczymy kwadraty i odejmujemy'
      - eq: 'h_b^2 = 25 - 9 = 16'
        op: 'Szukamy dodatniej liczby, której kwadrat to $16$'
        why: '$4 \cdot 4 = 16$, a wysokość jest dodatnia – to trójka pitagorejska $3, 4, 5$.'
      - eq: 'h_b = 4\ \text{cm}'
    final: 'h_b = 4\ \text{cm}'
  - label: 'c) Pole powierzchni bocznej'
    task: 'P_b = 3 \cdot \frac{a \cdot h_b}{2}'
    idea: 'Podstawa jest trójkątem, więc ścian bocznych jest $3$ – wszystkie przystające, każda o podstawie $6\ \text{cm}$ i wysokości $4\ \text{cm}$.'
    final: 'P_b = 3 \cdot \frac{6 \cdot 4}{2} = 3 \cdot 12 = 36\ \text{cm}^2'
  - label: 'd) Pole powierzchni całkowitej'
    task: 'P_c = P_p + P_b'
    idea: 'Jedna podstawa z punktu a) i pole boczne z punktu c). $9\sqrt{3}$ i $36$ to nie są wyrazy podobne (jeden ma czynnik $\sqrt{3}$, drugi nie), więc wynik dokładny zostaje sumą.'
    final: 'P_c = (9\sqrt{3} + 36)\ \text{cm}^2'
result: 'Pole powierzchni całkowitej ostrosłupa wynosi **$(9\sqrt{3} + 36)\ \text{cm}^2$**.'
```

```derivation
title: 'Przykład 4 – czworościan foremny (ekspresowy rachunek!)'
intro: 'Krawędź czworościanu foremnego $a = 8\ \text{cm}$. Obliczamy pole powierzchni całkowitej.'
task: 'P_c = 4 \cdot \frac{a^2\sqrt{3}}{4}'
idea: 'Czworościan foremny ma cztery ściany – podstawę i trzy ściany boczne – i wszystkie są jednakowymi trójkątami równobocznymi o boku $a$. Pole całkowite to cztery pola trójkąta równobocznego.'
steps:
  - eq: 'P_c = 4 \cdot \frac{a^2\sqrt{3}}{4}'
    op: 'Skracamy $4$ przed ułamkiem z $4$ w mianowniku'
    why: 'Mnożenie przez $4$ i dzielenie przez $4$ znoszą się: cztery ćwiartki liczby $a^2\sqrt{3}$ to cała ta liczba.'
  - eq: 'P_c = a^2\sqrt{3}'
    op: 'Podstawiamy $a = 8\ \text{cm}$'
  - eq: 'P_c = 8^2\sqrt{3} = 64\sqrt{3}\ \text{cm}^2'
    note: 'Szybkie sprawdzenie: jedna ściana ma pole $\frac{64\sqrt{3}}{4} = 16\sqrt{3}\ \text{cm}^2$, a cztery ściany dają $4 \cdot 16\sqrt{3} = 64\sqrt{3}\ \text{cm}^2$.'
final: 'P_c = 64\sqrt{3}\ \text{cm}^2'
result: 'Pole powierzchni całkowitej czworościanu foremnego wynosi **$64\sqrt{3}\ \text{cm}^2$**.'
```

## Przećwicz schemat i zadania

```steps
title: Cztery kroki do pewnego pola powierzchni ostrosłupa
steps:
  - icon: '1'
    title: 'Sprawdź, czy znasz wysokość ściany bocznej hb'
    text: 'Jeśli w treści jest tylko $H$ lub $k$, wyznacz najpierw $h_b$ z twierdzenia Pitagorasa (pamiętaj o połowie boku $\frac{a}{2}$!).'
  - icon: '2'
    title: 'Oblicz pole jednej podstawy (Pp)'
    text: 'Dla kwadratu $a^2$, dla trójkąta równobocznego $\frac{a^2\sqrt{3}}{4}$, dla sześciokąta foremnego $6 \cdot \frac{a^2\sqrt{3}}{4}$.'
  - icon: '3'
    title: 'Oblicz pole powierzchni bocznej (Pb)'
    text: 'Policz pole jednego trójkąta bocznego ($\frac{a \cdot h_b}{2}$) i pomnóż przez liczbę ścian bocznych $n$.'
  - icon: '4'
    title: 'Dodaj Pp + Pb (lub zostaw samo Pb, jeśli liczysz dach!)'
    text: 'Uważnie sprawdź w treści zadania, czy bryła jest pełna, czy pytają tylko o poszycie dachu albo namiotu bez podłogi.'
done: 'Gdy pilnujesz hb zamiast H, żadne zadanie na pole ostrosłupa nie ma tajemnic!'
```

```match
title: Połącz opis ostrosłupa z jego polem powierzchni
pairs:
  - { left: 'Czworościan foremny o krawędzi 4 cm (Pc)', right: '$16\sqrt{3}\ \text{cm}^2$' }
  - { left: 'Ostrosłup praw. czworokątny: a = 4 cm, hb = 5 cm (Pb)', right: '$40\ \text{cm}^2$' }
  - { left: 'Ostrosłup praw. czworokątny: a = 4 cm, hb = 5 cm (Pc)', right: '$56\ \text{cm}^2$' }
  - { left: 'Ostrosłup praw. trójkątny: a = 4 cm, hb = 5 cm (Pb)', right: '$30\ \text{cm}^2$' }
  - { left: 'Ostrosłup praw. sześciokątny: a = 4 cm, hb = 5 cm (Pb)', right: '$60\ \text{cm}^2$' }
```

```reveal
title: Zadanie 1 – blachodachówka na dach altany
prompt: 'Dach ogrodowej altany ma kształt powierzchni bocznej ostrosłupa prawidłowego czworokątnego o boku podstawy $a = 6\ \text{m}$ i wysokości dachu (bryły) $H = 4\ \text{m}$. Ile metrów kwadratowych blachodachówki potrzeba na pokrycie tego dachu (bez uwzględniania odpadów)?'
hint: 'Dach to tylko $4$ trójkątne ściany boczne (bez podłogi!). Najpierw wyznacz wysokość trójkątnej połaci dachu $h_b$ z Pitagorasa.'
idea: 'Dach to tylko cztery trójkątne ściany boczne – bez podłogi – więc liczymy samo pole boczne $P_b$. Do pola trójkąta potrzebna jest wysokość połaci $h_b$, a znamy wysokość dachu $H$: najpierw wyznaczymy $h_b$ z twierdzenia Pitagorasa.'
parts:
  - label: 'a) Wysokość połaci dachu'
    task: 'h_b^2 = H^2 + \left(\frac{a}{2}\right)^2'
    idea: 'Wysokość dachu $H = 4\ \text{m}$ stoi pionowo nad środkiem podstawy, a od jej spodu do środka krawędzi jest pół boku: $\frac{6\ \text{m}}{2} = 3\ \text{m}$. Te dwa odcinki to przyprostokątne, a wysokość połaci $h_b$ – przeciwprostokątna (Trójkąt 1).'
    steps:
      - eq: 'h_b^2 = 4^2 + 3^2'
        op: 'Liczymy kwadraty i dodajemy'
      - eq: 'h_b^2 = 16 + 9 = 25'
        op: 'Szukamy dodatniej liczby, której kwadrat to $25$'
        why: '$5 \cdot 5 = 25$ – to trójka pitagorejska $3, 4, 5$. Długość jest dodatnia.'
      - eq: 'h_b = 5\ \text{m}'
    final: 'h_b = 5\ \text{m}'
  - label: 'b) Pole dachu'
    task: 'P_b = 4 \cdot \frac{a \cdot h_b}{2}'
    idea: 'Każda połać to trójkąt o podstawie $6\ \text{m}$ i wysokości $h_b = 5\ \text{m}$, a pole trójkąta to połowa iloczynu podstawy i wysokości. Połacie są cztery i wszystkie jednakowe.'
    steps:
      - eq: 'P_{\text{połaci}} = \frac{6 \cdot 5}{2} = 15\ \text{m}^2'
        op: 'Mnożymy przez $4$ – cztery połacie'
      - eq: 'P_b = 4 \cdot 15 = 60\ \text{m}^2'
    final: 'P_b = 60\ \text{m}^2'
result: 'Na pokrycie dachu altany potrzeba **$60\ \text{m}^2$** blachodachówki.'
```

```reveal
title: Zadanie 2 – zadanie odwrotne (od pola całkowitego do wysokości bryły)
prompt: 'Pole powierzchni całkowitej ostrosłupa prawidłowego czworokątnego wynosi $96\ \text{cm}^2$, a krawędź jego podstawy ma długość $a = 6\ \text{cm}$. Oblicz wysokość ściany bocznej $h_b$ oraz wysokość ostrosłupa $H$.'
hint: 'Odejmij pole kwadratowej podstawy od pola całkowitego, podziel przez $4$, aby dostać pole jednej ściany bocznej, a na końcu użyj Trójkąta 1.'
idea: 'Ostrosłup ma jedną podstawę: $P_c = P_p + P_b$. Od pola całkowitego odejmujemy pole kwadratowej podstawy i dostajemy pole czterech ścian; z pola jednej ściany wyznaczymy $h_b$, a potem z trójkąta prostokątnego w środku bryły – $H$.'
parts:
  - label: 'a) Wysokość ściany bocznej'
    task: '\frac{a \cdot h_b}{2} = \frac{P_c - P_p}{4}'
    idea: 'Pole całkowite to podstawa i cztery jednakowe ściany. Po odjęciu kwadratowej podstawy i podzieleniu przez $4$ dostaniemy pole jednej ściany – a to trójkąt o podstawie $a = 6\ \text{cm}$ i nieznanej wysokości $h_b$.'
    steps:
      - eq: 'P_b = 96 - 6^2 = 96 - 36 = 60\ \text{cm}^2'
        op: 'Dzielimy przez $4$ – tyle jest jednakowych ścian'
        why: 'Podstawa to kwadrat o boku $6\ \text{cm}$, więc $P_p = 6^2 = 36\ \text{cm}^2$. Gdy odejmiemy ją od całości, zostają same ściany boczne.'
      - eq: 'P_{\text{ściany}} = 60 : 4 = 15\ \text{cm}^2'
        op: 'Pole ściany zapisujemy wzorem na pole trójkąta'
        why: 'Ściana to trójkąt o podstawie $6\ \text{cm}$ i wysokości $h_b$, a pole trójkąta to $\frac{a \cdot h_b}{2}$. Powstaje równanie z jedną niewiadomą.'
      - eq: '\frac{6 \cdot h_b}{2} = 15'
        op: 'Skracamy: $\frac{6}{2} = 3$'
        why: 'Połowa z $6 \cdot h_b$ to $3 \cdot h_b$ – przez $2$ dzielimy tylko liczbę $6$.'
      - eq: '3h_b = 15'
        op: 'Dzielimy obie strony przez $3$'
        why: 'Trzy jednakowe odcinki $h_b$ mają razem $15$, więc jeden ma trzy razy mniej.'
      - eq: 'h_b = 5\ \text{cm}'
    final: 'h_b = 5\ \text{cm}'
  - label: 'b) Wysokość ostrosłupa'
    task: 'H^2 = h_b^2 - \left(\frac{a}{2}\right)^2'
    idea: 'W środku bryły jest trójkąt prostokątny (Trójkąt 1): przyprostokątne to wysokość bryły $H$ i pół boku podstawy, $\frac{6}{2} = 3\ \text{cm}$, a przeciwprostokątna – wysokość ściany $h_b = 5\ \text{cm}$. Szukamy przyprostokątnej, więc od kwadratu $h_b$ odejmujemy kwadrat połowy boku.'
    steps:
      - eq: 'H^2 = 5^2 - 3^2'
        op: 'Liczymy kwadraty i odejmujemy'
      - eq: 'H^2 = 25 - 9 = 16'
        op: 'Szukamy dodatniej liczby, której kwadrat to $16$'
        why: '$4 \cdot 4 = 16$. Wynik ma sens: przyprostokątna $H$ jest krótsza od przeciwprostokątnej $h_b = 5\ \text{cm}$.'
      - eq: 'H = 4\ \text{cm}'
    final: 'H = 4\ \text{cm}'
result: 'Wysokość ściany bocznej wynosi **$h_b = 5\ \text{cm}$**, a wysokość całego ostrosłupa **$H = 4\ \text{cm}$**.'
```

## Sprawdź się

```quiz
title: 'Quiz: pole powierzchni ostrosłupów prawidłowych'
questions:
  - question: 'Ostrosłup prawidłowy czworokątny ma krawędź podstawy 8 cm i wysokość ściany bocznej 10 cm. Jakie jest jego pole powierzchni całkowitej?'
    options:
      - text: '$224\ \text{cm}^2$'
        correct: true
      - text: '$160\ \text{cm}^2$'
        feedback: 'To tylko pole powierzchni bocznej ($4 \cdot \frac{8 \cdot 10}{2} = 160$) – trzeba dodać pole kwadratowej podstawy!'
      - text: '$288\ \text{cm}^2$'
        feedback: 'Dodano dwie podstawy ($2 \cdot 64 + 160$), a ostrosłup ma tylko JEDNĄ podstawę!'
      - text: '$384\ \text{cm}^2$'
        feedback: 'Zapomniano o podzieleniu przez 2 we wzorze na pole trójkąta bocznego.'
    explanation: |
      Pole jednej kwadratowej podstawy:

      $$
      P_p = 8^2 = 64\ \text{cm}^2
      $$

      Pole czterech trójkątów bocznych:

      $$
      P_b = 4 \cdot \frac{8 \cdot 10}{2} = 160\ \text{cm}^2
      $$

      Razem pole całkowite wynosi:

      $$
      P_c = 64 + 160 = 224\ \text{cm}^2
      $$
  - question: 'Ile wynosi pole powierzchni całkowitej czworościanu foremnego o krawędzi 6 cm?'
    options:
      - text: '$36\sqrt{3}\ \text{cm}^2$'
        correct: true
      - text: '$9\sqrt{3}\ \text{cm}^2$'
        feedback: '$9\sqrt{3}\ \text{cm}^2$ to pole tylko JEDNEJ ściany czworościanu – trzeba pomnożyć przez 4.'
      - text: '$27\sqrt{3}\ \text{cm}^2$'
        feedback: '$27\sqrt{3}\ \text{cm}^2$ to pole boczne (3 ściany), bez podstawy.'
      - text: '$144\sqrt{3}\ \text{cm}^2$'
        feedback: 'Sprawdź wzór: jedna ściana ma $\frac{a^2\sqrt{3}}{4}$, więc 4 ściany dają po prostu $a^2\sqrt{3} = 36\sqrt{3}\ \text{cm}^2$.'
    explanation: |
      Czworościan foremny ma $4$ ściany będące trójkątami równobocznymi, więc:

      $$
      P_c = 4 \cdot \frac{a^2\sqrt{3}}{4} = a^2\sqrt{3}
      $$

      Dla $a = 6\ \text{cm}$ otrzymujemy:

      $$
      P_c = 6^2\sqrt{3} = 36\sqrt{3}\ \text{cm}^2
      $$
  - question: 'Ostrosłup prawidłowy czworokątny ma krawędź podstawy 10 cm i wysokość bryły H = 12 cm. Jakie jest jego pole powierzchni bocznej?'
    options:
      - text: '$260\ \text{cm}^2$'
        correct: true
      - text: '$240\ \text{cm}^2$'
        feedback: 'Użyto wysokości bryły H = 12 cm zamiast wysokości ściany bocznej hb! Najpierw policz $h_b = \sqrt{12^2 + 5^2} = 13\ \text{cm}$.'
      - text: '$360\ \text{cm}^2$'
        feedback: '$360\ \text{cm}^2$ to pole CAŁKOWITE ($100 + 260$), a pytanie dotyczy tylko pola bocznego.'
      - text: '$65\ \text{cm}^2$'
        feedback: '$65\ \text{cm}^2$ to pole tylko jednej z czterech ścian bocznych.'
    explanation: |
      Najpierw z Trójkąta 1 ($\frac{a}{2} = 5\ \text{cm}$, $H = 12\ \text{cm}$) wyznaczamy $h_b$:

      $$
      h_b^2 = 12^2 + 5^2
      $$

      $$
      h_b^2 = 144 + 25 = 169
      $$

      $$
      h_b = 13\ \text{cm}
      $$

      Teraz obliczamy pole powierzchni bocznej ($4$ trójkąty):

      $$
      P_b = 4 \cdot \frac{10 \cdot 13}{2} = 260\ \text{cm}^2
      $$
  - question: 'Ostrosłup prawidłowy trójkątny ma krawędź podstawy 8 cm i wysokość ściany bocznej 7 cm. Jego pole powierzchni całkowitej wynosi:'
    options:
      - text: '$(16\sqrt{3} + 84)\ \text{cm}^2$'
        correct: true
      - text: '$(32\sqrt{3} + 84)\ \text{cm}^2$'
        feedback: 'Ostrosłup ma jedną podstawę ($P_p = \frac{64\sqrt{3}}{4} = 16\sqrt{3}\ \text{cm}^2$), nie dwie!'
      - text: '$100\sqrt{3}\ \text{cm}^2$'
        feedback: 'Nie wolno łączyć $16\sqrt{3} + 84$ w jedną liczbę z pierwiastkiem!'
      - text: '$(16\sqrt{3} + 168)\ \text{cm}^2$'
        feedback: 'We wzorze na pole trójkąta bocznego dzielimy przez 2: $3 \cdot \frac{8 \cdot 7}{2} = 84\ \text{cm}^2$.'
    explanation: |
      Pole podstawy (trójkąt równoboczny o boku $8\ \text{cm}$):

      $$
      P_p = \frac{8^2\sqrt{3}}{4} = 16\sqrt{3}\ \text{cm}^2
      $$

      Pole trzech ścian bocznych:

      $$
      P_b = 3 \cdot \frac{8 \cdot 7}{2} = 84\ \text{cm}^2
      $$

      Razem pole całkowite wynosi $(16\sqrt{3} + 84)\ \text{cm}^2$.
  - question: 'Krawędź podstawy ostrosłupa prawidłowego sześciokątnego wynosi 5 cm, a wysokość ściany bocznej 8 cm. Ile wynosi pole powierzchni bocznej tej bryły?'
    options:
      - text: '$120\ \text{cm}^2$'
        correct: true
      - text: '$240\ \text{cm}^2$'
        feedback: 'Ściany boczne są trójkątami, a nie prostokątami – pamiętaj o dzieleniu przez 2!'
      - text: '$80\ \text{cm}^2$'
        feedback: 'Ostrosłup sześciokątny ma 6 ścian bocznych, a nie 4.'
      - text: '$20\ \text{cm}^2$'
        feedback: '$20\ \text{cm}^2$ to pole tylko jednej ze sześciu ścian bocznych.'
    explanation: |
      Jedna ściana boczna jest trójkątem o polu:

      $$
      P_{\text{ściany}} = \frac{5 \cdot 8}{2} = 20\ \text{cm}^2
      $$

      Sześć takich ścian daje razem:

      $$
      P_b = 6 \cdot 20 = 120\ \text{cm}^2
      $$
```

## Podsumowanie

- Pole powierzchni całkowitej ostrosłupa wynosi **$P_c = P_p + P_b$** – pamiętaj, że ostrosłup ma **tylko jedną podstawę**!
- Pole boczne ostrosłupa prawidłowego to suma pól $n$ jednakowych trójkątów równoramiennych: **$P_b = n \cdot \frac{a \cdot h_b}{2}$**.
- Zanim policzysz pole boczne, upewnij się, że masz **wysokość ściany bocznej $h_b$** – jeśli dane są $H$ lub $k$, najpierw wyznacz $h_b$ z twierdzenia Pitagorasa.
- **Czworościan foremny** ma 4 identyczne trójkąty równoboczne, więc jego pole całkowite wyraża się krótkim wzorem **$P_c = a^2\sqrt{3}$**.
- Przy zadaniach o dachach i namiotach bez podłogi liczymy wyłącznie **pole boczne $P_b$**.
