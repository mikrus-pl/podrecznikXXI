---
title: "Pole powierzchni prostopadłościanu"
requirements: ["kl4-6.4.21"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz, dlaczego pole powierzchni prostopadłościanu to po prostu suma pól jego sześciu prostokątnych ścian,
  - obliczysz pole powierzchni całkowitej prostopadłościanu i sześcianu (także po zamianie jednostek),
  - rozwiążesz zadania praktyczne z bryłami bez jednej ściany, np. otwartym pudełkiem, akwarium lub pokojem do malowania.
keywords: [pole powierzchni, prostopadłościan, sześcian, siatka, trzy pary ścian, pole całkowite, pudełko bez wieczka]
---

## Ile papieru potrzeba na owinięcie prezentu?

Hania kupiła dla babci grę planszową w pudełku o wymiarach **$30\text{ cm} \times 20\text{ cm} \times 5\text{ cm}$** i chce owinąć je ozdobnym papierem. Został jej kawałek papieru o powierzchni $2000\text{ cm}^2$. Zanim chwyci za nożyczki, woli sprawdzić, jaką powierzchnię mają razem wszystkie ściany pudełka.

Jak zmierzyć powierzchnię bryły, skoro nie da się jej położyć płasko na kratkach? Wystarczy w wyobraźni **rozciąć pudełko wzdłuż krawędzi i rozłożyć je na stole w płaską siatkę**! Wtedy bryła zamienia się w dobrze znane, płaskie prostokąty.

```scene
model: matematyka/pudelko-powierzchnia
title: Pudełko Hani rozłożone na siatkę
caption: Przejdź przewodnik, a potem rozkładaj pudełko suwakiem i zmieniaj jego wymiary. Liczby na ścianach siatki to ich pola w cm².
height: 470
controls:
  - { id: rozloz, label: Rozłóż pudełko, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: wieczko, label: Wieczko, type: toggle, value: true }
  - { id: a, label: Długość, type: slider, min: 10, max: 30, step: 5, value: 30, unit: cm }
  - { id: b, label: Szerokość, type: slider, min: 5, max: 20, step: 5, value: 20, unit: cm }
  - { id: c, label: Wysokość, type: slider, min: 5, max: 20, step: 5, value: 5, unit: cm }
steps:
  - title: Pudełko Hani
    text: 'Pudełko z grą ma wymiary **30 cm × 20 cm × 5 cm**. Ile papieru zakryje wszystkie jego ściany? Bryły nie da się położyć na kratkach – ale można ją rozciąć.'
    state: { rozloz: 0, wieczko: true, a: 30, b: 20, c: 5 }
  - title: Rozcinamy wzdłuż krawędzi
    text: 'Wieczko odchyla się, a ściany boczne kładą się na stole. Z bryły powstała **siatka** – sześć płaskich prostokątów. Niczego nie przybyło ani nie ubyło.'
    state: { rozloz: 100, wieczko: true, a: 30, b: 20, c: 5 }
  - title: 'Para 1: dół i góra'
    text: 'Dno i wieczko to dwa jednakowe prostokąty **30 × 20**. Każdy ma pole 600 cm², razem **2 · 600 = 1200 cm²**.'
    focus: podstawy
    camera: [2.9, 8.6, 8.7]
    target: [0, 0.2, 1.3]
    state: { rozloz: 100, wieczko: true, a: 30, b: 20, c: 5 }
  - title: 'Para 2: przód i tył'
    text: 'Dwa prostokąty **30 × 5**. Każdy ma pole 150 cm², razem **2 · 150 = 300 cm²**.'
    focus: przod-tyl
    camera: [2.9, 8.6, 8.7]
    target: [0, 0.2, 1.3]
    state: { rozloz: 100, wieczko: true, a: 30, b: 20, c: 5 }
  - title: 'Para 3: lewy i prawy bok'
    text: 'Dwa prostokąty **20 × 5**. Każdy ma pole 100 cm², razem **2 · 100 = 200 cm²**.'
    focus: boki
    camera: [2.9, 8.6, 8.7]
    target: [0, 0.2, 1.3]
    state: { rozloz: 100, wieczko: true, a: 30, b: 20, c: 5 }
  - title: Dodajemy trzy pary
    text: '1200 + 300 + 200 = **1700 cm²**. Tyle wynosi pole siatki, czyli pole powierzchni całego pudełka. Hania ma 2000 cm² papieru – wystarczy.'
    state: { rozloz: 100, wieczko: true, a: 30, b: 20, c: 5 }
  - title: Składamy z powrotem
    text: 'Ściany wracają na swoje miejsca, a ich pola się nie zmieniają. **Pole powierzchni bryły to pole jej siatki.**'
    state: { rozloz: 0, wieczko: true, a: 30, b: 20, c: 5 }
  - title: Twoja kolej
    text: 'Zmieniaj wymiary suwakami i patrz, które pary ścian rosną. Potem wyłącz wieczko – która liczba w rachunku się zmieni?'
    state: { rozloz: 100, wieczko: true, a: 30, b: 20, c: 5 }
parts:
  - id: podstawy
    name: Dół i góra
    text: 'Dwie podstawy – jednakowe prostokąty o bokach **długość × szerokość**. Gdy pudełko nie ma wieczka, liczymy tylko jedną.'
  - id: przod-tyl
    name: Przód i tył
    text: 'Dwa jednakowe prostokąty o bokach **długość × wysokość**.'
  - id: boki
    name: Lewy i prawy bok
    text: 'Dwa jednakowe prostokąty o bokach **szerokość × wysokość**.'
  - id: wymiary
    name: Trzy wymiary
    text: 'Trzy krawędzie wychodzące z jednego wierzchołka: długość, szerokość i wysokość. Każda ściana ma dwa z tych trzech wymiarów.'
```

```callout
kind: definicja
title: Pole powierzchni całkowitej prostopadłościanu
text: '**Pole powierzchni całkowitej** prostopadłościanu ($P_c$) to **suma pól wszystkich jego sześciu ścian**, czyli po prostu pole jego rozłożonej siatki. Mierzymy je w jednostkach pola: $\text{mm}^2$, $\text{cm}^2$, $\text{dm}^2$, $\text{m}^2$.'
```

## Trzy pary jednakowych ścian

Gdy rozłożysz pudełko Hani na płaską siatkę, od razu zobaczysz porządek! Ściany prostopadłościanu nie są sześcioma przypadkowymi prostokątami – układają się w dokładnie **trzy pary identycznych prostokątów**:
- **dół i góra** (dwie podstawy): każda ma wymiary $30\text{ cm} \times 20\text{ cm}$,
- **przód i tył**: każda ma wymiary $30\text{ cm} \times 5\text{ cm}$,
- **lewy i prawy bok**: każda ma wymiary $20\text{ cm} \times 5\text{ cm}$.

Zobacz krok po kroku, jak błyskawicznie policzyć pole powierzchni pudełka Hani.

```derivation
title: Sposób 1 – Liczymy trzy pary ścian pudełka 30 cm × 20 cm × 5 cm
steps:
  - label: 'Para 1 – Dół i góra (dwie podstawy $30\text{ cm} \times 20\text{ cm}$)'
    text: 'Jedna podstawa ma pole $30 \cdot 20 = 600\text{ cm}^2$, więc obie razem:'
    eq: 'P_1 = 2 \cdot 600 = 1200\text{ cm}^2'
    op: 'Liczymy drugą parę ścian: przód i tył'
    why: 'Zostały jeszcze dwie pary jednakowych prostokątów.'
  - label: 'Para 2 – Przód i tył (dwie ściany $30\text{ cm} \times 5\text{ cm}$)'
    text: 'Przednia ściana ma pole $30 \cdot 5 = 150\text{ cm}^2$, więc razem z tylną:'
    eq: 'P_2 = 2 \cdot 150 = 300\text{ cm}^2'
    op: 'Liczymy trzecią parę ścian: lewy i prawy bok'
    why: 'To ostatnie dwie ściany z sześciu.'
  - label: 'Para 3 – Lewy i prawy bok (dwie ściany $20\text{ cm} \times 5\text{ cm}$)'
    text: 'Jedna boczna ściana ma pole $20 \cdot 5 = 100\text{ cm}^2$, więc oba boki:'
    eq: 'P_3 = 2 \cdot 100 = 200\text{ cm}^2'
    op: 'Dodajemy pola wszystkich trzech par ścian'
    why: 'Suma sześciu ścian daje pole powierzchni całkowitej pudełka.'
  - label: 'Krok 4 – Suma trzech par'
    eq: 'P_c = 1200 + 300 + 200 = 1700\text{ cm}^2'
result: 'Pole powierzchni pudełka wynosi **$1700\text{ cm}^2$**. Hania ma $2000\text{ cm}^2$ papieru, więc spokojnie wystarczy – zostanie jeszcze zapas na zakładki!'
```

Możesz też policzyć to jeszcze sprytniej, metodą **„pół pudełka razy dwa”**: najpierw dodaj pola tylko trzech różnych ścian (dół + przód + prawy bok), a potem wynik pomnóż przez $2$:

```derivation
title: Sposób 2 – „Pół pudełka razy dwa”
steps:
  - label: 'Krok 1 – Zapisujemy sumę trzech różnych ścian pomnożoną przez $2$'
    eq: 'P_c = 2 \cdot (30 \cdot 20 + 30 \cdot 5 + 20 \cdot 5)'
    op: 'Obliczamy pola trzech ścian w nawiasie'
    why: 'Mnożenie wykonujemy przed dodawaniem.'
  - label: 'Krok 2 – Suma pól połowy pudełka'
    eq: 'P_c = 2 \cdot (600 + 150 + 100)'
    op: 'Dodajemy liczby w nawiasie ($600 + 150 + 100 = 850$)'
    why: 'Otrzymamy łączne pole trzech różnych ścian.'
  - label: 'Krok 3 – Podwajamy wynik'
    eq: 'P_c = 2 \cdot 850 = 1700\text{ cm}^2'
result: 'Wychodzi identycznie: **$1700\text{ cm}^2$** – a mnożenie przez $2$ wykonujemy tylko raz!'
```

Jeśli krawędzie wychodzące z jednego wierzchołka prostopadłościanu oznaczymy literami $a$, $b$, $c$, to oba sposoby zapiszemy krótko:

$$
\begin{aligned}
P_c &= 2 \cdot a \cdot b + 2 \cdot a \cdot c + 2 \cdot b \cdot c \\
P_c &= 2 \cdot (a \cdot b + a \cdot c + b \cdot c)
\end{aligned}
$$

## Sześcian – sześć jednakowych kwadratów

W **sześcianie** o krawędzi $a$ sprawa jest jeszcze prostsza! Każda z sześciu ścian to dokładnie taki sam kwadrat o polu $a \cdot a = a^2$. Dlatego pole powierzchni całkowitej sześcianu wynosi:

$$
P_c = 6 \cdot a^2
$$

```scene
model: matematyka/pudelko-powierzchnia
title: Sześcian – sześć jednakowych kwadratów
caption: Rozłóż sześcian i zmieniaj długość krawędzi. Każda z sześciu ścian ma takie samo pole.
height: 440
params: { szescian: true }
controls:
  - { id: rozloz, label: Rozłóż sześcian, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: a, label: Krawędź, type: slider, min: 1, max: 10, step: 1, value: 4, unit: cm }
steps:
  - title: Sześcian o krawędzi 4 cm
    text: 'W sześcianie wszystkie krawędzie są równe. Jak wyglądają jego ściany po rozłożeniu?'
    state: { rozloz: 0, a: 4 }
  - title: Sześć takich samych kwadratów
    text: 'Każda ściana to kwadrat **4 × 4** o polu 16 cm². Ścian jest sześć, więc pole powierzchni to **6 · 16 = 96 cm²**.'
    state: { rozloz: 100, a: 4 }
  - title: Dwa razy dłuższa krawędź
    text: 'Krawędź ma teraz 8 cm. Każdy kwadrat ma pole 8 · 8 = 64 cm², czyli **4 razy** większe niż przedtem. Całe pole powierzchni też rośnie 4 razy: 6 · 64 = 384 cm².'
    state: { rozloz: 100, a: 8 }
parts:
  - id: sciany
    name: Ściany sześcianu
    text: 'Sześć jednakowych kwadratów. Pole jednego to **krawędź · krawędź**.'
  - id: wymiary
    name: Krawędź
    text: 'W sześcianie długość, szerokość i wysokość są takie same.'
```

Na przykład sześcian o krawędzi $4\text{ cm}$ ma jedną ścianę o polu $4 \cdot 4 = 16\text{ cm}^2$, a całe jego pole powierzchni to $6 \cdot 16 = \mathbf{96\text{ cm}^2}$.

```callout
kind: uwaga
title: 'Dwie pułapki: różne jednostki i pudełko bez wieczka!'
text: 'Po pierwsze, **przed mnożeniem zawsze zamień wymiary na tę samą jednostkę** (np. jeśli długość podano w decymetrach, a szerokość w centymetrach, zamień decymetry na centymetry!). Po drugie, czytaj uważnie treść: **akwarium bez przykrywy** albo **otwarta skrzynka** ma tylko **5 ścian**, a przy malowaniu pokoju nie malujemy podłogi i często odejmujemy powierzchnię okien oraz drzwi!'
```

### Przykład z życia: otwarte akwarium Stasia

Staś chce zamówić u szklarza otwarte z góry akwarium o długości $50\text{ cm}$, szerokości $30\text{ cm}$ i wysokości $40\text{ cm}$. Ile $\text{cm}^2$ (i ile $\text{dm}^2$) szkła zużyje szklarz?

```scene
model: matematyka/pudelko-powierzchnia
title: Akwarium bez pokrywy
caption: Rozłóż akwarium na siatkę i policz szyby. Przełącznik dokłada pokrywę.
height: 460
params: { a: 50, b: 30, c: 40 }
controls:
  - { id: rozloz, label: Rozłóż akwarium, type: slider, min: 0, max: 100, step: 5, value: 0, unit: "%" }
  - { id: wieczko, label: Pokrywa, type: toggle, value: false }
steps:
  - title: Akwarium Stasia
    text: 'Akwarium ma wymiary **50 cm × 30 cm × 40 cm** i jest otwarte z góry. Blady zarys pokazuje miejsce, w którym byłaby pokrywa.'
    state: { rozloz: 0, wieczko: false }
  - title: Pięć szyb na stole
    text: 'Po rozłożeniu widać **5 prostokątów**. Szóstego – pokrywy – szklarz nie wycina.'
    state: { rozloz: 100, wieczko: false }
  - title: Dno jest tylko jedno
    text: 'W pierwszej parze liczymy tym razem jeden prostokąt: **1 · 50 · 30 = 1500 cm²**.'
    focus: podstawy
    camera: [2.9, 8.6, 8.7]
    target: [0, 0.2, 1.3]
    state: { rozloz: 100, wieczko: false }
  - title: Cztery szyby boczne
    text: 'Przód i tył: 2 · 50 · 40 = 4000 cm². Boki: 2 · 30 · 40 = 2400 cm². Razem z dnem: 1500 + 4000 + 2400 = **7900 cm²**, czyli 79 dm² szkła.'
    state: { rozloz: 100, wieczko: false }
  - title: A z pokrywą?
    text: 'Dokładamy pokrywę – taki sam prostokąt jak dno. Pole rośnie o 1500 cm², do 9400 cm². Zawsze sprawdzaj w treści zadania, które ściany naprawdę liczymy.'
    state: { rozloz: 100, wieczko: true }
parts:
  - id: podstawy
    name: Dno (i pokrywa)
    text: 'Prostokąt 50 × 30. W otwartym akwarium jest tylko dno.'
  - id: przod-tyl
    name: Przednia i tylna szyba
    text: 'Dwa prostokąty 50 × 40.'
  - id: boki
    name: Szyby boczne
    text: 'Dwa prostokąty 30 × 40.'
```

```derivation
title: Przykład – Ile szkła potrzeba na otwarte akwarium Stasia?
intro: 'Akwarium jest otwarte z góry, więc liczymy dokładnie **$5$ szyb** (bez górnej pokrywy): jedno dno i cztery szyby boczne.'
steps:
  - label: 'Krok 1 – Dno (tylko jedna szyba $50\text{ cm} \times 30\text{ cm}$)'
    eq: 'P_{\text{dna}} = 50 \cdot 30 = 1500\text{ cm}^2'
    op: 'Obliczamy pole przedniej i tylnej szyby'
    why: 'Dwie szyby o wymiarach $50\text{ cm} \times 40\text{ cm}$ mają po $2000\text{ cm}^2$ każda.'
  - label: 'Krok 2 – Przód i tył (dwie szyby)'
    eq: 'P_{\text{przód-tył}} = 2 \cdot 2000 = 4000\text{ cm}^2'
    op: 'Obliczamy pole lewej i prawej szyby bocznej'
    why: 'Dwie szyby boczne o wymiarach $30\text{ cm} \times 40\text{ cm}$ mają po $1200\text{ cm}^2$ każda.'
  - label: 'Krok 3 – Lewy i prawy bok (dwie szyby)'
    eq: 'P_{\text{boki}} = 2 \cdot 1200 = 2400\text{ cm}^2'
    op: 'Dodajemy pola wszystkich pięciu szyb'
    why: 'Suma da łączną powierzchnię potrzebnego szkła w $\text{cm}^2$.'
  - label: 'Krok 4 – Łączna powierzchnia szkła w $\text{cm}^2$'
    eq: 'P = 1500 + 4000 + 2400 = 7900\text{ cm}^2'
    op: 'Zamieniamy $\text{cm}^2$ na $\text{dm}^2$ (dzielimy przez $100$)'
    why: 'Ponieważ $1\text{ dm}^2 = 10 \cdot 10 = 100\text{ cm}^2$, skreślamy dwa zera.'
  - label: 'Krok 5 – Wynik w decymetrach kwadratowych'
    eq: '7900\text{ cm}^2 = 79\text{ dm}^2'
result: 'Szklarz zużyje dokładnie **$7900\text{ cm}^2$**, czyli **$79\text{ dm}^2$** szkła.'
```

## Twoja kolej

```order
title: Kolejność kroków przy liczeniu pola powierzchni
task: Ułóż kroki w najbezpieczniejszej kolejności, aby uniknąć pomyłek w obliczeniach.
items:
  - 'Sprawdź, czy wszystkie krawędzie są podane w tej samej jednostce; jeśli nie, zamień je.'
  - 'Upewnij się z treści zadania, czy bryła jest pełna (6 ścian), czy czegoś brakuje (np. wieczka).'
  - 'Oblicz pola potrzebnych ścian (pamiętając o parach jednakowych prostokątów).'
  - 'Dodaj pola wszystkich uwzględnionych ścian i zapisz wynik z właściwą jednostką kwadratową.'
```

```match
title: Połącz bryłę z jej polem powierzchni całkowitej
pairs:
  - { left: 'sześcian o krawędzi 2 cm', right: '24 cm²' }
  - { left: 'sześcian o krawędzi 5 cm', right: '150 cm²' }
  - { left: 'prostopadłościan 4 cm × 3 cm × 2 cm', right: '52 cm²' }
  - { left: 'prostopadłościan 10 cm × 5 cm × 2 cm', right: '160 cm²' }
  - { left: 'sześcian o krawędzi 1 dm', right: '600 cm²' }
```

```reveal
title: Zadanie 1 – pudełko na herbatę w różnych jednostkach
prompt: 'Metalowe pudełko na herbatę ma kształt prostopadłościanu o wymiarach $1{,}5\text{ dm} \times 10\text{ cm} \times 8\text{ cm}$. Oblicz pole powierzchni całkowitej tego pudełka w $\text{cm}^2$ i w $\text{dm}^2$.'
hint: 'Najpierw zamień $1{,}5\text{ dm}$ na centymetry ($1\text{ dm} = 10\text{ cm}$), a potem użyj metody „pół pudełka razy dwa”.'
steps:
  - label: 'Krok 1 – Ujednolicamy jednostki na centymetry'
    eq: '1{,}5\text{ dm} = 15\text{ cm}'
    op: 'Obliczamy pola trzech różnych ścian pudełka'
    why: 'Wszystkie krawędzie mamy teraz w centymetrach: $15\text{ cm}$, $10\text{ cm}$ i $8\text{ cm}$.'
  - label: 'Krok 2 – Pola trzech różnych ścian (połowa pudełka)'
    eq: '\begin{aligned} P_1 &= 15 \cdot 10 = 150\text{ cm}^2 \\ P_2 &= 15 \cdot 8 = 120\text{ cm}^2 \\ P_3 &= 10 \cdot 8 = 80\text{ cm}^2 \end{aligned}'
    op: 'Dodajemy pola trzech ścian'
    why: 'Otrzymujemy pole połowy pudełka, które potem wystarczy pomnożyć przez $2$.'
  - label: 'Krok 3 – Suma połowy pudełka'
    eq: '150 + 120 + 80 = 350\text{ cm}^2'
    op: 'Mnożymy przez $2$, aby uwzględnić wszystkie sześć ścian'
    why: 'Każda z trzech obliczonych ścian ma swoją identyczną parę po przeciwnej stronie.'
  - label: 'Krok 4 – Pole powierzchni całkowitej w $\text{cm}^2$'
    eq: 'P_c = 2 \cdot 350 = 700\text{ cm}^2'
    op: 'Zamieniamy $\text{cm}^2$ na $\text{dm}^2$ (dzielimy przez $100$)'
    why: 'Ponieważ $1\text{ dm}^2 = 100\text{ cm}^2$, dzielimy $700$ przez $100$.'
  - label: 'Krok 5 – Pole w $\text{dm}^2$'
    eq: '700 : 100 = 7\text{ dm}^2'
result: 'Pole powierzchni całkowitej pudełka wynosi **$700\text{ cm}^2$**, czyli **$7\text{ dm}^2$**.'
```

```reveal
title: Zadanie 2 – zagadkowa krawędź sześcianu
prompt: 'Na oklejenie wszystkich sześciu ścian pewnego sześcianu zużyto dokładnie $150\text{ cm}^2$ kolorowego papieru. Jaką długość ma jedna krawędź tego sześcianu?'
hint: 'Podziel całe pole powierzchni przez liczbę ścian sześcianu, aby poznać pole jednego kwadratu.'
steps:
  - label: 'Krok 1 – Pole jednej kwadratowej ściany'
    text: 'Sześcian ma $6$ jednakowych ścian, więc dzielimy całe pole przez $6$.'
    eq: 'P_{\text{ściany}} = 150 : 6 = 25\text{ cm}^2'
    op: 'Szukamy boku kwadratu o polu $25\text{ cm}^2$'
    why: 'Pole kwadratu to $a \cdot a$, więc szukamy liczby, która pomnożona przez samą siebie daje $25$.'
  - label: 'Krok 2 – Długość krawędzi sześcianu'
    text: 'Ponieważ $5 \cdot 5 = 25$, szukany bok kwadratu ma długość $5\text{ cm}$.'
    eq: 'a = 5\text{ cm}'
result: 'Jedna krawędź tego sześcianu ma długość **$5\text{ cm}$**.'
```

```reveal
title: Zadanie 3 – malowanie garderoby Niny
prompt: 'Nina pomaga tacie pomalować ściany boczne i sufit małej garderoby o długości $3\text{ m}$, szerokości $2\text{ m}$ i wysokości $2{,}5\text{ m}$. Podłogi oczywiście nie malują, a drzwi zajmują $2\text{ m}^2$ i również zostają niepomalowane. Ile metrów kwadratowych powierzchni trzeba pomalować?'
hint: 'Policz pole sufitu ($3 \cdot 2$) oraz czterech ścian bocznych (dwie $3 \times 2{,}5$ i dwie $2 \times 2{,}5$), dodaj je, a na koniec odejmij $2\text{ m}^2$ drzwi.'
steps:
  - label: 'Krok 1 – Pole sufitu ($3\text{ m} \times 2\text{ m}$)'
    eq: 'P_{\text{sufitu}} = 3 \cdot 2 = 6\text{ m}^2'
    op: 'Liczymy pole dwóch dłuższych ścian ($3\text{ m} \times 2{,}5\text{ m}$)'
    why: 'Jedna dłuższa ściana ma pole $3 \cdot 2{,}5 = 7{,}5\text{ m}^2$, a ściany są dwie.'
  - label: 'Krok 2 – Dwie dłuższe ściany'
    eq: 'P_{\text{dłuższe}} = 2 \cdot 7{,}5 = 15\text{ m}^2'
    op: 'Liczymy pole dwóch krótszych ścian ($2\text{ m} \times 2{,}5\text{ m}$)'
    why: 'Jedna krótsza ściana ma pole $2 \cdot 2{,}5 = 5\text{ m}^2$, a ściany są dwie.'
  - label: 'Krok 3 – Dwie krótsze ściany'
    eq: 'P_{\text{krótsze}} = 2 \cdot 5 = 10\text{ m}^2'
    op: 'Dodajemy sufit i wszystkie cztery ściany boczne'
    why: 'Podłogi nie malujemy, więc sumujemy tylko $5$ powierzchni.'
  - label: 'Krok 4 – Powierzchnia przed odjęciem drzwi'
    eq: '6 + 15 + 10 = 31\text{ m}^2'
    op: 'Odejmujemy powierzchnię drzwi ($2\text{ m}^2$)'
    why: 'Drzwi zostają niepomalowane, więc zmniejszają powierzchnię malowania.'
  - label: 'Krok 5 – Powierzchnia do pomalowania'
    eq: 'P = 31 - 2 = 29\text{ m}^2'
result: 'Trzeba pomalować dokładnie **$29\text{ m}^2$** powierzchni.'
```

## Sprawdź się

```quiz
title: Cztery pytania o pole powierzchni prostopadłościanu
questions:
  - question: 'Ile wynosi pole powierzchni całkowitej prostopadłościanu o wymiarach $6\text{ cm} \times 4\text{ cm} \times 3\text{ cm}$?'
    options:
      - text: '$108\text{ cm}^2$'
        correct: true
      - text: '$54\text{ cm}^2$'
        feedback: '$54\text{ cm}^2$ to suma pól tylko trzech ścian (połowy pudełka). Pomnóż wynik przez 2!'
      - text: '$72\text{ cm}^2$'
        feedback: '$6 \cdot 4 \cdot 3 = 72$ to iloczyn trzech krawędzi (objętość), a nie pole powierzchni.'
      - text: '$52\text{ cm}^2$'
        feedback: '$4 \cdot (6 + 4 + 3) = 52\text{ cm}$ to suma długości krawędzi, nie pole powierzchni!'
    explanation: |
      Liczymy pola trzech różnych ścian (połowy pudełka):

      $$
      \begin{aligned}
      6 \cdot 4 &= 24\text{ cm}^2 \\
      6 \cdot 3 &= 18\text{ cm}^2 \\
      4 \cdot 3 &= 12\text{ cm}^2
      \end{aligned}
      $$

      Dodajemy je:

      $$
      24 + 18 + 12 = 54\text{ cm}^2
      $$

      Mnożymy przez $2$:

      $$
      P_c = 2 \cdot 54 = 108\text{ cm}^2
      $$
  - question: 'Jakie jest pole powierzchni całkowitej sześcianu o krawędzi $7\text{ cm}$?'
    options:
      - text: '$294\text{ cm}^2$'
        correct: true
      - text: '$49\text{ cm}^2$'
        feedback: '$49\text{ cm}^2$ to pole tylko jednej kwadratowej ściany – sześcian ma ich 6!'
      - text: '$42\text{ cm}^2$'
        feedback: 'Jedna ściana to kwadrat $7 \cdot 7 = 49\text{ cm}^2$, a nie $7 \text{ cm}$ razy $6$.'
      - text: '$343\text{ cm}^2$'
        feedback: '$7 \cdot 7 \cdot 7 = 343$ to trzecia potęga (objętość), a w polu liczymy $6 \cdot 7^2$.'
    explanation: |
      Pole jednej kwadratowej ściany:

      $$
      7 \cdot 7 = 49\text{ cm}^2
      $$

      Sześcian ma $6$ jednakowych ścian:

      $$
      P_c = 6 \cdot 49 = 294\text{ cm}^2
      $$
  - question: 'Otwarte pudełko na przybory (bez wieczka) ma podstawę $10\text{ cm} \times 6\text{ cm}$ i wysokość $4\text{ cm}$. Jakie jest pole jego zewnętrznej powierzchni?'
    options:
      - text: '$188\text{ cm}^2$'
        correct: true
      - text: '$248\text{ cm}^2$'
        feedback: '$248\text{ cm}^2$ to pole zamkniętego pudełka – trzeba odjąć brakujące wieczko ($60\text{ cm}^2$)!'
      - text: '$128\text{ cm}^2$'
        feedback: 'To tylko cztery ściany boczne – nie zapomnij doliczyć dna ($60\text{ cm}^2$)!'
      - text: '$240\text{ cm}^2$'
        feedback: '$10 \cdot 6 \cdot 4 = 240$ to objętość, a tutaj dodajemy pola pięciu prostokątów.'
    explanation: |
      Dno (tylko jedno):

      $$
      10 \cdot 6 = 60\text{ cm}^2
      $$

      Przód i tył (dwie ściany) oraz lewy i prawy bok (dwie ściany):

      $$
      2 \cdot (10 \cdot 4) = 80\text{ cm}^2, \qquad 2 \cdot (6 \cdot 4) = 48\text{ cm}^2
      $$

      Dodajemy wszystkie pięć ścian:

      $$
      P = 60 + 80 + 48 = 188\text{ cm}^2
      $$
  - question: 'Krawędź sześcianu wydłużono dwukrotnie (na przykład z $3\text{ cm}$ do $6\text{ cm}$). Ile razy wzrosło jego pole powierzchni całkowitej?'
    options:
      - text: '4 razy'
        correct: true
      - text: '2 razy'
        feedback: 'Sprawdź na liczbach: dla $3\text{ cm}$ pole to $6 \cdot 9 = 54\text{ cm}^2$, a dla $6\text{ cm}$ to $6 \cdot 36 = 216\text{ cm}^2$. Podziel $216 : 54$!'
      - text: '6 razy'
        feedback: 'Liczba ścian (6) się nie zmienia – powiększa się pole każdego kwadratu.'
      - text: '8 razy'
        feedback: '8 razy rośnie objętość, a pole kwadratu o dwukrotnie dłuższym boku rośnie $2 \cdot 2 = 4$ razy!'
    explanation: 'Każda kwadratowa ściana ma teraz oba boki 2 razy dłuższe, więc jej pole rośnie $2 \cdot 2 = 4$ razy, a tym samym całe pole powierzchni rośnie 4 razy.'
```

## Podsumowanie

- **Pole powierzchni całkowitej prostopadłościanu** to suma pól wszystkich jego sześciu ścian (czyli pole jego siatki): $P_c = 2 \cdot (a \cdot b + a \cdot c + b \cdot c)$.
- **Pole powierzchni całkowitej sześcianu** o krawędzi $a$ wynosi $P_c = 6 \cdot a^2$.
- Zanim pomnożysz wymiary ścian, **sprowadź wszystkie krawędzie do jednej jednostki** (np. samych centymetrów albo samych decymetrów).
- W zadaniach z życia (akwarium, skrzynka bez wieczka, malowanie ścian) zawsze sprawdź, **które ściany rzeczywiście liczymy**.
