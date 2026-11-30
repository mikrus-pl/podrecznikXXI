---
title: "Pole powierzchni graniastosłupów trójkątnych, czworokątnych i sześciokątnych"
requirements: ["kl7-8.3.14", "kl7-8.3.5"]
minutes: 45
status: szkic
goals:
  - 'wyjaśnisz na podstawie rozłożonej siatki wzory P_c = 2P_p + P_b oraz P_b = O_p · H,'
  - 'obliczysz pole powierzchni graniastosłupa prawidłowego trójkątnego, czworokątnego i sześciokątnego,'
  - 'wyznaczysz pole powierzchni graniastosłupa prostego o podstawie rombu lub trapezu z pomocą twierdzenia Pitagorasa.'
keywords: [pole powierzchni całkowitej, pole powierzchni bocznej, siatka graniastosłupa, obwód podstawy, trójkąt równoboczny, sześciokąt foremny, romb, trapez]
---

## Ile papieru potrzeba na zapakowanie pudełka?

Wyobraź sobie, że masz tekturowe pudełko na herbatę w kształcie graniastosłupa – bez zakładek i bez klejenia na zapas. Chcesz dokładnie policzyć, ile centymetrów kwadratowych kartonu zużyto na jego produkcję. Najprostszy sposób to wziąć nożyczki, rozciąć pudełko wzdłuż wybranych krawędzi i **rozłożyć wszystkie ściany na płasko na stole**.

Powstała figura płaska to **siatka graniastosłupa**, a jej pole to dokładnie **pole powierzchni całkowitej ($P_c$)** tej bryły! Kiedy raz zobaczysz rozłożoną siatkę, nie musisz już uczyć się osobnych wzorów dla każdego kształtu graniastosłupa.

## Siatka zdradza uniwersalny wzór na pole powierzchni

```scene
model: matematyka/graniastoslup-czy-ostroslup
title: Płaszcz graniastosłupa to jeden prostokąt
caption: 'Suwak rozkłada bryłę na siatkę. Fioletowe ściany boczne układają się w jeden pasek, a błękitne podstawy lądują po jego dwóch stronach.'
height: 440
params: { rodzaj: graniastoslup, liczniki: false }
controls:
  - id: n
    label: Podstawa
    type: choice
    value: '3'
    options:
      - { value: '3', label: trójkąt }
      - { value: '4', label: kwadrat }
      - { value: '6', label: sześciokąt }
  - { id: rozloz, label: Rozłóż na siatkę, type: slider, min: 0, max: 100, step: 5, value: 0, unit: '%' }
steps:
  - title: Zamknięte pudełko
    text: 'Graniastosłup prawidłowy trójkątny – jak pudełko na herbatę. Ma $2$ trójkątne podstawy i $3$ prostokątne ściany boczne.'
    state: { n: '3', rozloz: 0 }
  - title: Rozcinamy pudełko
    text: 'Przednia ściana kładzie się na stole, a pozostałe ściany boczne odchylają się od niej jak etykieta odklejana z puszki. Obie podstawy zostają przyczepione do przedniej ściany.'
    state: { n: '3', rozloz: 50 }
  - title: Pasek ścian bocznych
    text: 'Na płasko trzy prostokąty o wysokości $H$ stoją obok siebie i tworzą **jeden prostokąt**. Jego długość to $a + a + a$, czyli obwód podstawy $O_p$.'
    state: { n: '3', rozloz: 100 }
  - title: Inna podstawa – ten sam pomysł
    text: 'Sześciokąt w podstawie: pasek ma $6$ prostokątów, a jego długość to $6a = O_p$. Dlatego zawsze $P_b = O_p \cdot H$.'
    state: { n: '6', rozloz: 100 }
  - title: Dwie podstawy
    text: 'Do paska dochodzą dwie jednakowe podstawy – po jednej z każdej strony. Stąd $2P_p$ we wzorze $P_c = 2P_p + P_b$.'
    state: { n: '4', rozloz: 100 }
  - title: Twoja kolej
    text: 'Zmieniaj podstawę i powoli składaj siatkę suwakiem. Policz, ile prostokątów ma pasek i ile jest podstaw.'
    state: { n: '4', rozloz: 60 }
parts:
  - id: podstawy
    name: Podstawy
    text: 'Dwa jednakowe wielokąty – ich łączne pole to $2P_p$.'
  - id: sciany-boczne
    name: Ściany boczne
    text: 'Prostokąty o wspólnej wysokości $H$. Po rozłożeniu tworzą jeden prostokąt $O_p \times H$, więc $P_b = O_p \cdot H$.'
```

Rozetnij w wyobraźni jedną krawędź boczną dowolnego graniastosłupa prostego i rozwiń cały jego „płaszcz” ścian bocznych jak papierową etykietę z puszki. Co widzisz? Wszystkie prostokątne ściany boczne ustawiają się w jednym rzędzie i sklejają w **jeden wielki prostokąt**!

```text
                /\
               /  \   <- gorna podstawa (Pp)
              / a  \
     +-------+------+-------+
     |       |      |       |
     | sciana|sciana| sciana|   H (wysokosc graniastoslupa)
     |   1   |  2   |   3   |
     +-------+------+-------+
     |<---- a + b + c ----->|
        (obwod podstawy Op)
              \    /
               \  /   <- dolna podstawa (Pp)
                \/
```

Szerokość tego wielkiego prostokąta jest dokładnie równa sumie wszystkich boków podstawy – czyli **obwodowi podstawy ($O_p$)** – a jego wysokość to wysokość bryły **$H$**. Dlatego pole całej powierzchni bocznej liczymy jednym ruchem:
$$
P_b = O_p \cdot H.
$$

Do tego dokładamy dwie jednakowe podstawy (dolną i górną) i dostajemy wzór działający dla **każdego graniastosłupa prostego**:

```callout
kind: definicja
title: Pole powierzchni graniastosłupa prostego
text: 'Pole powierzchni całkowitej graniastosłupa prostego jest równe sumie pól obu jego podstaw oraz pola powierzchni bocznej: **$P_c = 2P_p + P_b$**, gdzie $P_p$ to pole jednej podstawy, a **$P_b = O_p \cdot H$** (obwód podstawy razy wysokość graniastosłupa).'
```

```callout
kind: uwaga
title: Uważaj na otwarte pudełka i akwaria!
text: 'W zadaniach z życia bryła nie zawsze jest zamknięta ze wszystkich stron. Jeśli liczysz ilość szkła na **otwarte akwarium** (bez przykrywy), dodajesz tylko **jedną** podstawę ($P = P_p + P_b$). Jeśli malujesz **ściany boczne** pokoju albo słupa, liczysz wyłącznie $P_b$. Czytaj treść uważnie!'
```

## Pola podstaw trzech graniastosłupów prawidłowych

W graniastosłupach prawidłowych w podstawie leżą wielokąty foremne o boku $a$. Ich pola znasz już z działu o trójkątach szczególnych – zwłaszcza pamiętaj o tym, że **sześciokąt foremny dzieli się dokładnie na $6$ przystających trójkątów równobocznych** o boku $a$!

| graniastosłup prawidłowy | pole jednej podstawy $P_p$ | obwód podstawy $O_p$ | pole boczne $P_b$ |
|---|---|---|---|
| trójkątny (trójkąt równoboczny o boku $a$) | $P_p = \dfrac{a^2\sqrt{3}}{4}$ | $3a$ | $3aH$ |
| czworokątny (kwadrat o boku $a$) | $P_p = a^2$ | $4a$ | $4aH$ |
| sześcian (krawędź $a$, więc $H = a$) | $P_p = a^2$ | $4a$ | $4a^2$ ($P_c = 6a^2$) |
| sześciokątny (sześciokąt foremny o boku $a$) | $P_p = 6 \cdot \dfrac{a^2\sqrt{3}}{4} = \dfrac{3a^2\sqrt{3}}{2}$ | $6a$ | $6aH$ |

```scene
model: matematyka/przekroje-graniastoslupa-i-ostroslupa
title: Pole powierzchni krok po kroku
caption: 'Rachunek obok liczy się z wymiarów bryły. Gdy w polu podstawy jest $\sqrt{3}$, pole całkowite zostaje w postaci dokładnej – jako suma, tak jak w przykładach poniżej.'
height: 460
params: { bryla: graniastoslup, n: 3, a: 6, jedn: cm, trojkat: 0, licz: pole }
controls:
  - { id: H, label: Wysokość H, type: slider, min: 2, max: 12, step: 1, value: 10, unit: cm }
  - { id: obrot, label: Obrót bryły, type: slider, min: -180, max: 180, step: 5, value: 30, unit: '°' }
steps:
  - title: Najpierw jedna podstawa
    text: 'Przykład 1: graniastosłup prawidłowy trójkątny, $a = 6\ \text{cm}$, $H = 10\ \text{cm}$. Podstawa to trójkąt równoboczny: $P_p = \frac{6^2\sqrt{3}}{4} = 9\sqrt{3}\ \text{cm}^2$.'
    state: { n: 3, a: 6, H: 10, etap: 1, obrot: 30 }
  - title: Pole boczne
    text: 'Trzy ściany boczne $6 \times 10$, czyli obwód podstawy razy wysokość: $P_b = 18 \cdot 10 = 180\ \text{cm}^2$.'
    state: { n: 3, a: 6, H: 10, etap: 2, obrot: 30 }
  - title: Pole całkowite
    text: 'Dwie podstawy i pole boczne: $P_c = 2 \cdot 9\sqrt{3} + 180 = (18\sqrt{3} + 180)\ \text{cm}^2 \approx 211{,}18\ \text{cm}^2$. Składnika z pierwiastkiem nie łączymy z liczbą bez pierwiastka.'
    state: { n: 3, a: 6, H: 10, etap: 3, obrot: 30 }
  - title: Sześciokąt foremny
    text: 'Przykład 2: $a = 4\ \text{cm}$, $H = 8\ \text{cm}$. Podstawa to $6$ trójkątów równobocznych: $P_p = 24\sqrt{3}\ \text{cm}^2$, a $P_b = 6 \cdot 4 \cdot 8 = 192\ \text{cm}^2$. Razem $(48\sqrt{3} + 192)\ \text{cm}^2$.'
    state: { n: 6, a: 4, H: 8, etap: 3, obrot: 0 }
  - title: Kwadrat w podstawie
    text: 'Graniastosłup prawidłowy czworokątny o $a = 6\ \text{cm}$ i $H = 10\ \text{cm}$: $P_c = 2 \cdot 36 + 4 \cdot 6 \cdot 10 = 72 + 240 = 312\ \text{cm}^2$ – tu bez pierwiastków.'
    state: { n: 4, a: 6, H: 10, etap: 3, obrot: 30 }
  - title: Twoja kolej
    text: 'Zmieniaj wysokość suwakiem. Które pole się zmienia: podstawy czy boczne? O ile rośnie $P_b$, gdy $H$ wzrośnie o $1\ \text{cm}$?'
    state: { n: 3, a: 6, H: 5, etap: 3, obrot: 30 }
parts:
  - id: podstawa
    name: Podstawa
    text: 'Dwie jednakowe podstawy – trójkąt równoboczny, kwadrat albo sześciokąt foremny o boku $a$.'
  - id: sciany-boczne
    name: Ściany boczne
    text: '$n$ jednakowych prostokątów $a \times H$. Razem dają $P_b = n \cdot a \cdot H = O_p \cdot H$.'
  - id: krawedz-podstawy
    name: Krawędź podstawy a
    text: 'Bok podstawy i zarazem krótszy bok każdej ściany bocznej.'
  - id: wysokosc
    name: Wysokość H
    text: 'Krawędź boczna – wspólny bok wszystkich ścian bocznych.'
  - id: obliczenia
    name: Rachunek
    text: 'Najpierw $P_p$, potem $P_b$, na końcu $P_c = 2P_p + P_b$.'
```

```derivation
title: 'Przykład 1 – graniastosłup prawidłowy trójkątny'
intro: 'Krawędź podstawy $a = 6\ \text{cm}$, wysokość bryły $H = 10\ \text{cm}$. Obliczamy pole powierzchni całkowitej.'
idea: 'Siatka graniastosłupa to dwie jednakowe podstawy (dolna i górna) oraz ściany boczne, które po rozłożeniu tworzą jeden prostokąt o bokach $O_p$ (obwód podstawy) i $H$. Stąd $P_c = 2P_p + P_b$, gdzie $P_b = O_p \cdot H$ – liczymy osobno podstawę i pole boczne, a potem dodajemy.'
parts:
  - label: 'a) Pole podstawy'
    task: 'P_p = \frac{a^2\sqrt{3}}{4}'
    idea: 'Podstawa to trójkąt równoboczny. Jego pole to połowa iloczynu boku $a$ i wysokości $\frac{a\sqrt{3}}{2}$, czyli $\frac{a^2\sqrt{3}}{4}$.'
    steps:
      - eq: 'P_p = \frac{6^2\sqrt{3}}{4}'
        op: 'Liczymy $6^2 = 36$ i dzielimy przez $4$'
        why: 'Do kwadratu podnosimy tylko bok $a$, nie $\sqrt{3}$. Potem $36 : 4 = 9$, a $\sqrt{3}$ zostaje jako czynnik.'
      - eq: 'P_p = \frac{36\sqrt{3}}{4} = 9\sqrt{3}\ \text{cm}^2'
    final: 'P_p = 9\sqrt{3}\ \text{cm}^2'
  - label: 'b) Pole powierzchni bocznej'
    task: 'P_b = O_p \cdot H'
    idea: 'Trzy jednakowe prostokątne ściany boczne rozłożone obok siebie tworzą jeden prostokąt: jego długość to obwód podstawy $O_p = 3a$, a szerokość – wysokość bryły $H$.'
    steps:
      - eq: 'O_p = 3 \cdot 6 = 18\ \text{cm}'
        op: 'Mnożymy obwód przez wysokość bryły'
      - eq: 'P_b = 18 \cdot 10 = 180\ \text{cm}^2'
    final: 'P_b = 180\ \text{cm}^2'
  - label: 'c) Pole powierzchni całkowitej'
    task: 'P_c = 2P_p + P_b'
    idea: 'Dodajemy dwie podstawy z punktu a) i pole boczne z punktu b). Składnika z $\sqrt{3}$ i liczby bez pierwiastka nie połączymy w jedną liczbę – to nie są wyrazy podobne – więc wynik dokładny zostaje sumą.'
    steps:
      - eq: 'P_c = 2 \cdot 9\sqrt{3} + 180'
        op: 'Mnożymy: $2P_p = 2 \cdot 9\sqrt{3} = 18\sqrt{3}\ \text{cm}^2$'
        why: 'Graniastosłup ma dwie jednakowe podstawy – dolną i górną – więc pole podstawy liczymy dwa razy.'
    final: 'P_c = (18\sqrt{3} + 180)\ \text{cm}^2'
result: 'Pole powierzchni całkowitej graniastosłupa wynosi **$(18\sqrt{3} + 180)\ \text{cm}^2$**.'
```

```callout
kind: uwaga
title: Nie łącz liczby z pierwiastkiem z liczbą bez pierwiastka!
text: 'Zapisu $18\sqrt{3} + 180$ **nie wolno** zamieniać na $198\sqrt{3}$! To tak, jakby dodać $18$ jabłek do $180$ złotych. Zostawiamy wynik dokładnie w postaci $(18\sqrt{3} + 180)\ \text{cm}^2$ – lub wyłączamy wspólny czynnik przed nawias: $18(\sqrt{3} + 10)\ \text{cm}^2$.'
```

```derivation
title: 'Przykład 2 – graniastosłup prawidłowy sześciokątny'
intro: 'Krawędź podstawy $a = 4\ \text{cm}$, wysokość bryły $H = 8\ \text{cm}$. Obliczamy pole powierzchni całkowitej.'
idea: 'Jak w przykładzie 1: $P_c = 2P_p + P_b$, gdzie $P_b = O_p \cdot H$. Nowe jest tylko pole podstawy – sześciokąta foremnego.'
parts:
  - label: 'a) Pole podstawy'
    task: 'P_p = 6 \cdot \frac{a^2\sqrt{3}}{4}'
    idea: 'Odcinki od środka sześciokąta foremnego do wierzchołków mają długość boku, więc dzielą go na $6$ jednakowych trójkątów równobocznych o boku $a$. Pole podstawy to sześć pól takiego trójkąta.'
    steps:
      - eq: 'P_p = 6 \cdot \frac{4^2\sqrt{3}}{4}'
        op: 'Pole jednego trójkąta: $\frac{4^2\sqrt{3}}{4} = \frac{16\sqrt{3}}{4} = 4\sqrt{3}\ \text{cm}^2$'
        why: 'Do kwadratu podnosimy tylko bok: $4^2 = 16$, a $16 : 4 = 4$. Czynnik $\sqrt{3}$ przepisujemy.'
      - eq: 'P_p = 6 \cdot 4\sqrt{3} = 24\sqrt{3}\ \text{cm}^2'
    final: 'P_p = 24\sqrt{3}\ \text{cm}^2'
  - label: 'b) Pole powierzchni bocznej'
    task: 'P_b = O_p \cdot H'
    idea: 'Sześć jednakowych prostokątnych ścian bocznych tworzy po rozłożeniu jeden prostokąt o długości $O_p = 6a$ i szerokości $H$.'
    steps:
      - eq: 'O_p = 6 \cdot 4 = 24\ \text{cm}'
        op: 'Mnożymy obwód przez wysokość bryły'
      - eq: 'P_b = 24 \cdot 8 = 192\ \text{cm}^2'
    final: 'P_b = 192\ \text{cm}^2'
  - label: 'c) Pole powierzchni całkowitej'
    task: 'P_c = 2P_p + P_b'
    idea: 'Dodajemy dwie podstawy z punktu a) i pole boczne z punktu b); wynik dokładny zostaje sumą, bo składnik z $\sqrt{3}$ i liczba bez pierwiastka to nie wyrazy podobne.'
    steps:
      - eq: 'P_c = 2 \cdot 24\sqrt{3} + 192'
        op: 'Mnożymy: $2P_p = 2 \cdot 24\sqrt{3} = 48\sqrt{3}\ \text{cm}^2$'
        why: 'Graniastosłup ma dolną i górną podstawę, więc pole podstawy liczymy dwa razy.'
    final: 'P_c = (48\sqrt{3} + 192)\ \text{cm}^2'
result: 'Pole powierzchni całkowitej graniastosłupa wynosi **$(48\sqrt{3} + 192)\ \text{cm}^2$**.'
```

## Graniastosłup prosty o podstawie rombu lub trapezu

Nie każdy graniastosłup prosty jest prawidłowy! Często w podstawie leży **romb** albo **trapez**. Wzór $P_c = 2P_p + O_p \cdot H$ działa dokładnie tak samo – trzeba tylko najpierw wyznaczyć brakujące boki podstawy (najczęściej z twierdzenia Pitagorasa), aby obliczyć obwód $O_p$.

```derivation
title: 'Przykład 3 – graniastosłup o podstawie rombu'
intro: 'Podstawą graniastosłupa prostego jest romb o przekątnych $e = 12\ \text{cm}$ i $f = 16\ \text{cm}$, a wysokość bryły wynosi $H = 5\ \text{cm}$. Obliczamy pole powierzchni całkowitej.'
idea: '$P_c = 2P_p + P_b$, gdzie $P_b = O_p \cdot H$. Pole podstawy dają przekątne rombu, ale do obwodu potrzebny jest bok – wyznaczymy go z twierdzenia Pitagorasa.'
parts:
  - label: 'a) Pole podstawy'
    task: 'P_p = \frac{e \cdot f}{2}'
    idea: 'Romb zajmuje dokładnie połowę prostokąta zbudowanego na jego przekątnych, więc jego pole to połowa iloczynu przekątnych.'
    final: 'P_p = \frac{12 \cdot 16}{2} = 96\ \text{cm}^2'
  - label: 'b) Bok rombu'
    task: 'a^2 = 6^2 + 8^2'
    idea: 'Przekątne rombu przecinają się pod kątem prostym i dzielą się na połowy: $12 : 2 = 6\ \text{cm}$ i $16 : 2 = 8\ \text{cm}$. Bok rombu jest przeciwprostokątną trójkąta o tych przyprostokątnych – stosujemy twierdzenie Pitagorasa.'
    steps:
      - eq: 'a^2 = 6^2 + 8^2'
        op: 'Liczymy kwadraty i dodajemy'
      - eq: 'a^2 = 36 + 64 = 100'
        op: 'Szukamy dodatniej liczby, której kwadrat to $100$'
        why: '$10 \cdot 10 = 100$, a bok jest dodatni. To podwojona trójka pitagorejska $3, 4, 5$: $6, 8, 10$.'
      - eq: 'a = 10\ \text{cm}'
    final: 'a = 10\ \text{cm}'
  - label: 'c) Pole powierzchni bocznej'
    task: 'P_b = O_p \cdot H'
    idea: 'Romb ma cztery równe boki, więc $O_p = 4a$. Ściany boczne rozłożone tworzą prostokąt o bokach $O_p$ i $H$.'
    steps:
      - eq: 'O_p = 4 \cdot 10 = 40\ \text{cm}'
        op: 'Mnożymy obwód przez wysokość bryły'
      - eq: 'P_b = 40 \cdot 5 = 200\ \text{cm}^2'
    final: 'P_b = 200\ \text{cm}^2'
  - label: 'd) Pole powierzchni całkowitej'
    task: 'P_c = 2P_p + P_b'
    idea: 'Dwie jednakowe podstawy z punktu a) (dolna i górna) i pole boczne z punktu c).'
    final: 'P_c = 2 \cdot 96 + 200 = 192 + 200 = 392\ \text{cm}^2'
result: 'Pole powierzchni całkowitej tego graniastosłupa wynosi **$392\ \text{cm}^2$**.'
```

```derivation
title: 'Przykład 4 – graniastosłup o podstawie trapezu prostokątnego'
intro: 'Podstawą graniastosłupa prostego jest trapez prostokątny o podstawach $10\ \text{cm}$ i $6\ \text{cm}$ oraz wysokości trapezu $h = 3\ \text{cm}$. Wysokość graniastosłupa wynosi $H = 7\ \text{cm}$. Obliczamy $P_c$.'
idea: '$P_c = 2P_p + P_b$, gdzie $P_b = O_p \cdot H$. Do obwodu podstawy brakuje ukośnego ramienia trapezu – wyznaczymy je z twierdzenia Pitagorasa.'
parts:
  - label: 'a) Pole podstawy'
    task: 'P_p = \frac{(a + b) \cdot h}{2}'
    idea: 'Dwa jednakowe trapezy złożone (jeden obrócony) dają równoległobok o podstawie $a + b$ i wysokości $h$ – trapez to połowa tego równoległoboku.'
    steps:
      - eq: 'P_p = \frac{(10 + 6) \cdot 3}{2}'
        op: 'Najpierw nawias: $10 + 6 = 16$'
      - eq: 'P_p = \frac{16 \cdot 3}{2} = 24\ \text{cm}^2'
    final: 'P_p = 24\ \text{cm}^2'
  - label: 'b) Ukośne ramię trapezu'
    task: 'c^2 = 3^2 + 4^2'
    idea: 'Wysokość trapezu poprowadzona z końca krótszej podstawy odcina trójkąt prostokątny. Jego przyprostokątne to wysokość $3\ \text{cm}$ i odcinek $10 - 6 = 4\ \text{cm}$ (o tyle dłuższa podstawa wystaje poza krótszą), a przeciwprostokątna to ukośne ramię $c$.'
    steps:
      - eq: 'c^2 = 3^2 + 4^2'
        op: 'Liczymy kwadraty i dodajemy'
      - eq: 'c^2 = 9 + 16 = 25'
        op: 'Szukamy dodatniej liczby, której kwadrat to $25$'
        why: '$5 \cdot 5 = 25$, a długość jest dodatnia – to trójka pitagorejska $3, 4, 5$.'
      - eq: 'c = 5\ \text{cm}'
    final: 'c = 5\ \text{cm}'
  - label: 'c) Pole powierzchni bocznej'
    task: 'P_b = O_p \cdot H'
    idea: 'Obwód to suma wszystkich czterech boków trapezu: dwóch podstaw, ramienia prostopadłego (równego wysokości, $3\ \text{cm}$) i ramienia ukośnego z punktu b).'
    steps:
      - eq: 'O_p = 10 + 6 + 3 + 5 = 24\ \text{cm}'
        op: 'Mnożymy obwód przez wysokość bryły'
      - eq: 'P_b = 24 \cdot 7 = 168\ \text{cm}^2'
    final: 'P_b = 168\ \text{cm}^2'
  - label: 'd) Pole powierzchni całkowitej'
    task: 'P_c = 2P_p + P_b'
    idea: 'Dwie jednakowe podstawy z punktu a) i pole boczne z punktu c).'
    final: 'P_c = 2 \cdot 24 + 168 = 48 + 168 = 216\ \text{cm}^2'
result: 'Pole powierzchni całkowitej graniastosłupa wynosi **$216\ \text{cm}^2$**.'
```

## Trening obliczeń

```steps
title: Cztery niezawodne kroki przy liczeniu pola powierzchni graniastosłupa
steps:
  - icon: '1'
    title: 'Narysuj samą podstawę na płasko'
    text: 'Zaznacz znane wymiary i sprawdź, czy znasz wszystkie boki podstawy. Jeśli jakiegoś brakuje, wyznacz go (np. z twierdzenia Pitagorasa).'
  - icon: '2'
    title: 'Policz pole jednej podstawy (Pp) i obwód podstawy (Op)'
    text: 'Zapisz oba wyniki wyraźnie z jednostkami: $P_p$ w jednostkach kwadratowych, a $O_p$ w jednostkach długości.'
  - icon: '3'
    title: 'Policz pole powierzchni bocznej (Pb)'
    text: 'Pomnóż obwód podstawy przez wysokość bryły: $P_b = O_p \cdot H$.'
  - icon: '4'
    title: 'Zsumuj ściany – sprawdź, czy bryła jest zamknięta!'
    text: 'Dla pełnego graniastosłupa oblicz $P_c = 2P_p + P_b$. Dla pudełka bez wieczka: $P = P_p + P_b$.'
done: 'Ten schemat chroni przed pominięciem którejkolwiek ściany!'
```

```match
title: Połącz opis podstawy graniastosłupa z polem JEDNEJ podstawy
pairs:
  - { left: 'Trójkąt równoboczny o boku 4 cm', right: '$4\sqrt{3}\ \text{cm}^2$' }
  - { left: 'Sześciokąt foremny o boku 2 cm', right: '$6\sqrt{3}\ \text{cm}^2$' }
  - { left: 'Kwadrat o boku 6 cm', right: '$36\ \text{cm}^2$' }
  - { left: 'Romb o przekątnych 6 cm i 8 cm', right: '$24\ \text{cm}^2$' }
  - { left: 'Trapez o podstawach 5 cm i 9 cm oraz wysokości 4 cm', right: '$28\ \text{cm}^2$' }
```

```reveal
title: Zadanie 1 – zadanie odwrotne (wyznacz wysokość z pola!)
prompt: 'Pole powierzchni całkowitej graniastosłupa prawidłowego czworokątnego wynosi $210\ \text{cm}^2$, a krawędź jego podstawy ma długość $a = 5\ \text{cm}$. Oblicz wysokość $H$ tej bryły.'
hint: 'Najpierw policz pole obu podstaw ($2P_p$) i odejmij je od pola całkowitego – otrzymasz pole powierzchni bocznej $P_b = 4aH$.'
idea: 'Wzór $P_c = 2P_p + O_p \cdot H$ zamieniamy w równanie z niewiadomą $H$. Podstawa graniastosłupa prawidłowego czworokątnego to kwadrat, więc znamy jego pole i obwód; po odjęciu obu podstaw od pola całkowitego zostaje pole boczne, z którego wyznaczymy $H$.'
steps:
  - eq: '2P_p + O_p \cdot H = P_c'
    op: 'Podstawiamy $P_p = 5^2$, $O_p = 4 \cdot 5$ i $P_c = 210$'
    why: 'Podstawa to kwadrat o boku $5\ \text{cm}$: jego pole to bok razy bok, a obwód – suma czterech równych boków.'
  - eq: '2 \cdot 5^2 + 4 \cdot 5 \cdot H = 210'
    op: 'Liczymy: $2P_p = 2 \cdot 25 = 50$ i $O_p = 4 \cdot 5 = 20$'
  - eq: '50 + 20H = 210'
    op: 'Odejmujemy $50$ od obu stron'
    why: 'Jak na wadze: zdejmujemy z obu szalek pole dwóch podstaw. Po lewej zostaje samo pole boczne $20H$, a po prawej $P_b = 210 - 50 = 160\ \text{cm}^2$.'
  - eq: '20H = 160'
    op: 'Dzielimy obie strony przez $20$'
    why: 'Ściany boczne tworzą prostokąt o długości $20\ \text{cm}$ i polu $160\ \text{cm}^2$. Jego drugi bok (wysokość bryły) to pole podzielone przez znany bok.'
  - eq: 'H = 160 : 20 = 8\ \text{cm}'
final: 'H = 8\ \text{cm}'
result: 'Wysokość tego graniastosłupa wynosi **$8\ \text{cm}$**.'
```

```reveal
title: Zadanie 2 – kartonowe pudełko na czekoladki
prompt: 'Pudełko na czekoladki ma kształt zamkniętego graniastosłupa prawidłowego trójkątnego o krawędzi podstawy $a = 8\ \text{cm}$ i długości (wysokości bryły) $H = 20\ \text{cm}$. Ile $\text{cm}^2$ kartonu potrzeba na wykonanie jednego pudełka (bez zakładek)? Podaj wynik dokładny oraz przybliżony, przyjmując $\sqrt{3} \approx 1{,}73$.'
hint: 'Pamiętaj, że leżące pudełko nadal ma dwie trójkątne podstawy, a $20\ \text{cm}$ to wysokość graniastosłupa!'
idea: 'Karton to cała powierzchnia zamkniętego graniastosłupa: $P_c = 2P_p + P_b$. Leżące pudełko nadal ma dwie trójkątne podstawy (to jego końce), a jego długość $20\ \text{cm}$ to wysokość bryły $H$.'
parts:
  - label: 'a) Pole podstawy'
    task: 'P_p = \frac{a^2\sqrt{3}}{4}'
    idea: 'Podstawa to trójkąt równoboczny o boku $8\ \text{cm}$.'
    steps:
      - eq: 'P_p = \frac{8^2\sqrt{3}}{4}'
        op: 'Liczymy $8^2 = 64$ i dzielimy przez $4$'
        why: 'Do kwadratu podnosimy tylko bok, nie $\sqrt{3}$. Potem $64 : 4 = 16$, a $\sqrt{3}$ zostaje jako czynnik.'
      - eq: 'P_p = \frac{64\sqrt{3}}{4} = 16\sqrt{3}\ \text{cm}^2'
    final: 'P_p = 16\sqrt{3}\ \text{cm}^2'
  - label: 'b) Pole powierzchni bocznej'
    task: 'P_b = 3 \cdot a \cdot H'
    idea: 'Trzy jednakowe prostokątne ściany, każda o wymiarach $a \times H$. Razem tworzą prostokąt o długości $O_p = 3 \cdot 8 = 24\ \text{cm}$ i szerokości $H = 20\ \text{cm}$.'
    final: 'P_b = 3 \cdot 8 \cdot 20 = 480\ \text{cm}^2'
  - label: 'c) Ile kartonu na pudełko?'
    task: 'P_c = 2P_p + P_b'
    idea: 'Dodajemy dwie podstawy z punktu a) i pole boczne z punktu b). Wynik dokładny zostaje sumą (składnik z $\sqrt{3}$ i liczba bez pierwiastka to nie wyrazy podobne); przybliżony dostaniemy, wstawiając $\sqrt{3} \approx 1{,}73$.'
    steps:
      - eq: 'P_c = 480 + 2 \cdot 16\sqrt{3}'
        op: 'Mnożymy: $2P_p = 2 \cdot 16\sqrt{3} = 32\sqrt{3}\ \text{cm}^2$'
        why: 'Zamknięte pudełko ma dwie trójkątne podstawy, więc pole podstawy liczymy dwa razy.'
      - eq: 'P_c = (480 + 32\sqrt{3})\ \text{cm}^2'
        op: 'Przybliżamy: $32\sqrt{3} \approx 32 \cdot 1{,}73 = 55{,}36$'
      - eq: 'P_c \approx 480 + 55{,}36 = 535{,}36\ \text{cm}^2'
    final: 'P_c = (480 + 32\sqrt{3})\ \text{cm}^2 \approx 535{,}36\ \text{cm}^2'
result: 'Na jedno pudełko potrzeba dokładnie **$(480 + 32\sqrt{3})\ \text{cm}^2$** kartonu, czyli około **$535{,}36\ \text{cm}^2$**.'
```

## Sprawdź się

```quiz
title: 'Quiz: pole powierzchni graniastosłupów'
questions:
  - question: 'Graniastosłup prawidłowy czworokątny ma krawędź podstawy 4 cm i wysokość 9 cm. Jakie jest jego pole powierzchni całkowitej?'
    options:
      - text: '$176\ \text{cm}^2$'
        correct: true
      - text: '$144\ \text{cm}^2$'
        feedback: 'To tylko pole powierzchni bocznej (4 · 4 · 9 = 144) – brakuje obu podstaw!'
      - text: '$160\ \text{cm}^2$'
        feedback: 'Dodano tylko jedną podstawę (144 + 16), a graniastosłup ma dwie podstawy.'
      - text: '$104\ \text{cm}^2$'
        feedback: 'Sprawdź pole ściany bocznej: 4 · 9 = 36 cm², a takich ścian są 4.'
    explanation: |
      Pole jednej podstawy i obu podstaw:

      $$
      P_p = 4^2 = 16\ \text{cm}^2, \qquad 2P_p = 32\ \text{cm}^2
      $$

      Pole powierzchni bocznej:

      $$
      P_b = 4 \cdot 4 \cdot 9 = 144\ \text{cm}^2
      $$

      Pole całkowite to suma obu części:

      $$
      P_c = 32 + 144 = 176\ \text{cm}^2
      $$
  - question: 'Ile wynosi pole powierzchni bocznej graniastosłupa prostego o obwodzie podstawy 22 cm i wysokości 6 cm?'
    options:
      - text: '$132\ \text{cm}^2$'
        correct: true
      - text: '$264\ \text{cm}^2$'
        feedback: 'Nie mnożymy pola bocznego przez 2 – przez 2 mnożymy tylko pole jednej podstawy.'
      - text: '$66\ \text{cm}^2$'
        feedback: 'Ściany boczne są prostokątami, więc we wzorze $P_b = O_p \cdot H$ nie dzielimy przez 2.'
      - text: 'Nie da się obliczyć bez znajomości kształtu podstawy'
        feedback: 'Da się! Po rozłożeniu siatki wszystkie ściany boczne tworzą jeden prostokąt o bokach $O_p$ i $H$.'
    explanation: |
      Dla każdego graniastosłupa prostego korzystamy ze wzoru $P_b = O_p \cdot H$:

      $$
      P_b = 22 \cdot 6 = 132\ \text{cm}^2
      $$
  - question: 'Graniastosłup prawidłowy sześciokątny ma krawędź podstawy 2 cm i wysokość 5 cm. Jego pole powierzchni całkowitej wynosi:'
    options:
      - text: '$(12\sqrt{3} + 60)\ \text{cm}^2$'
        correct: true
      - text: '$(6\sqrt{3} + 60)\ \text{cm}^2$'
        feedback: 'To suma pola bocznego i tylko JEDNEJ podstawy ($P_p = 6\sqrt{3}\ \text{cm}^2$).'
      - text: '$72\sqrt{3}\ \text{cm}^2$'
        feedback: 'Nie wolno dodawać $12\sqrt{3} + 60$ jako $72\sqrt{3}$!'
      - text: '$(12\sqrt{3} + 30)\ \text{cm}^2$'
        feedback: 'Obwód sześciokąta to $6 \cdot 2 = 12\ \text{cm}$, więc $P_b = 12 \cdot 5 = 60\ \text{cm}^2$.'
    explanation: |
      Jedna podstawa składa się z $6$ trójkątów równobocznych o boku $2\ \text{cm}$:

      $$
      P_p = 6 \cdot \frac{2^2\sqrt{3}}{4} = 6\sqrt{3}\ \text{cm}^2
      $$

      Obie podstawy mają razem $2P_p = 12\sqrt{3}\ \text{cm}^2$. Pole boczne wynosi:

      $$
      P_b = 6 \cdot 2 \cdot 5 = 60\ \text{cm}^2
      $$

      Łącznie dostajemy $(12\sqrt{3} + 60)\ \text{cm}^2$.
  - question: 'Sześcian ma pole powierzchni całkowitej równe 96 cm². Jaką długość ma jego krawędź?'
    options:
      - text: '$4\ \text{cm}$'
        correct: true
      - text: '$16\ \text{cm}$'
        feedback: '$16\ \text{cm}^2$ to pole jednej ściany (96 : 6 = 16). Trzeba jeszcze wyciągnąć pierwiastek!'
      - text: '$8\ \text{cm}$'
        feedback: 'Dla krawędzi 8 cm pole jednej ściany wynosiłoby 64 cm², a całego sześcianu 384 cm².'
      - text: '$6\ \text{cm}$'
        feedback: 'Sześcian o krawędzi 6 cm ma pole $6 \cdot 36 = 216\ \text{cm}^2$.'
    explanation: |
      Sześcian ma $6$ jednakowych kwadratowych ścian, więc dzielimy przez $6$:

      $$
      6a^2 = 96
      $$

      $$
      a^2 = 16
      $$

      Wyciągamy pierwiastek kwadratowy:

      $$
      a = 4\ \text{cm}
      $$
  - question: 'Akwarium bez pokrywy ma kształt prostopadłościanu o podstawie 50 cm × 30 cm i wysokości 40 cm. Ile centymetrów kwadratowych szkła zużyto na jego wykonanie?'
    options:
      - text: '$7900\ \text{cm}^2$'
        correct: true
      - text: '$9400\ \text{cm}^2$'
        feedback: 'Policzono obie podstawy (razem z górną pokrywą), a akwarium jest otwarte od góry!'
      - text: '$6400\ \text{cm}^2$'
        feedback: 'To tylko 4 ściany boczne – brakuje szklanego dna akwarium.'
      - text: '$60\,000\ \text{cm}^2$'
        feedback: 'To objętość w centymetrach sześciennych ($50 \cdot 30 \cdot 40$), a nie pole szkła!'
    explanation: |
      Pole szklanego dna (jednej podstawy):

      $$
      P_p = 50 \cdot 30 = 1500\ \text{cm}^2
      $$

      Obwód dna wynosi $O_p = 2 \cdot (50 + 30) = 160\ \text{cm}$, więc pole czterech ścian bocznych to:

      $$
      P_b = 160 \cdot 40 = 6400\ \text{cm}^2
      $$

      Łączna powierzchnia szkła:

      $$
      P = 1500 + 6400 = 7900\ \text{cm}^2
      $$
```

## Podsumowanie

- Pole powierzchni całkowitej graniastosłupa prostego obliczamy ze wzoru **$P_c = 2P_p + P_b$**.
- Po rozłożeniu siatki wszystkie ściany boczne tworzą jeden prostokąt o bokach równych obwodowi podstawy $O_p$ i wysokości $H$, więc **$P_b = O_p \cdot H$**.
- Dla graniastosłupów prawidłowych o boku podstawy $a$ pole jednej podstawy wynosi: $\frac{a^2\sqrt{3}}{4}$ (trójkątny), $a^2$ (czworokątny), $6 \cdot \frac{a^2\sqrt{3}}{4} = \frac{3a^2\sqrt{3}}{2}$ (sześciokątny).
- Gdy podstawa jest rombem lub trapezem, najpierw wyznaczamy brakujące boki (z twierdzenia Pitagorasa), aby policzyć obwód podstawy $O_p$.
- W zadaniach praktycznych zawsze sprawdzaj, czy obiekt jest zamknięty ($2P_p + P_b$), otwarty od góry ($P_p + P_b$), czy liczymy wyłącznie ściany boczne ($P_b$).
