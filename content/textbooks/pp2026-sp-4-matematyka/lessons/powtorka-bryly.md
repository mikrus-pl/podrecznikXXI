---
title: 'Powtórka: prostopadłościany i sześciany'
kind: powtorka
requirements: []
minutes: 45
status: szkic
goals:
  - przypomnisz sobie najważniejsze pojęcia z rozdziału o bryłach,
  - przećwiczysz obliczenia długości krawędzi, rozpoznawanie siatek i liczenie kostek w budowlach,
  - rozwiążesz zadania łączące kilka tematów w jedną całość.
keywords: [powtórka, bryły, prostopadłościan, sześcian, siatka, budowle z sześcianów]
---

## Mapa rozdziału

```steps
title: Co już umiesz po tym rozdziale?
steps:
  - icon: 🧊
    text: '**Bryły wokół nas**: rozróżniasz figury płaskie i przestrzenne. Rozpoznajesz prostopadłościan, sześcian, graniastosłup, ostrosłup, walec, stożek i kulę.'
  - icon: 📦
    text: '**Prostopadłościan i sześcian**: mają po **6 ścian** (3 pary jednakowych), **12 krawędzi** (3 czwórki równych) i **8 wierzchołków**. Każdy sześcian jest prostopadłościanem.'
  - icon: ✂️
    text: '**Siatka sześcianu**: składa się z 6 kwadratów połączonych w jednym kawałku (5 zgięć, 7 rozcięć). Istnieje **11 różnych siatek**; pasek $1 \times 6$, blok $2 \times 3$ i dwa wieczka po jednej stronie nie złożą się w sześcian.'
  - icon: 📐
    text: '**Siatka prostopadłościanu**: ma 3 pary jednakowych prostokątów, a krawędzie stykające się po złożeniu muszą mieć identyczną długość. Do sklejenia modelu potrzeba 7 skrzydełek.'
  - icon: 🏗️
    text: '**Budowle z sześcianów**: liczysz kostki (także te ukryte!) metodą warstw albo planem z góry. Znasz pełne sześciany ($2 \times 2 \times 2 = 8$, $3 \times 3 \times 3 = 27$) i sprawdzasz wszystkie przypadki.'
done: Gotowe do powtórki!
```

Zanim zaczniesz liczyć, obejrzyj zamek Franka z Wyzwania 2 – także od środka.

```scene
model: matematyka/budowla-z-szescianow
title: 'Przypomnij sobie w obrazie: zamek Franka'
caption: Obracaj budowlę. Kartka przed nią to plan z góry – liczba w polu mówi, ile kostek stoi w słupku. Kliknięcie pola dokłada kostkę.
height: 470
params: { plan: "332/321/211", licznik: razem }
controls:
  - id: licz
    label: Licz
    type: choice
    value: brak
    options:
      - { value: brak, label: bez liczenia }
      - { value: slupki, label: słupkami }
      - { value: warstwy, label: warstwami }
  - { id: rozsun, label: Rozsuń piętra, type: toggle, value: false }
  - { id: rentgen, label: Rentgen, type: toggle, value: false }
  - { id: dopelnij, label: Dopełnij do sześcianu, type: toggle, value: false }
steps:
  - title: Plan z góry
    text: 'Tylny rząd: 3, 3, 2. Środkowy: 3, 2, 1. Przedni: 2, 1, 1. Każda liczba to wysokość jednego słupka.'
    state: { licz: brak, rozsun: false, rentgen: false, dopelnij: false }
    focus: plan
  - title: Kostki, których nie widać
    text: 'Z przodu nie widać wszystkich kostek. Rentgen pokazuje na zielono te ukryte – plan z góry liczy je razem z widocznymi.'
    state: { licz: brak, rozsun: false, rentgen: true, dopelnij: false }
  - title: Słupkami
    text: 'Dodajemy rzędy planu: $8 + 6 + 4 = 18$ kostek.'
    state: { licz: slupki, rozsun: false, rentgen: false, dopelnij: false }
  - title: Warstwami
    text: 'Rozsuwamy piętra: parter 9, 1. piętro 6, 2. piętro 3. Razem $9 + 6 + 3 = 18$ – tyle samo.'
    state: { licz: warstwy, rozsun: true, rentgen: false, dopelnij: false }
  - title: Do pełnego sześcianu
    text: 'Pełny sześcian $3 \times 3 \times 3$ ma 27 kostek. Brakujących jest $27 - 18 = 9$. Kliknij pola planu i zbuduj go.'
    state: { licz: brak, rozsun: false, rentgen: false, dopelnij: true }
parts:
  - id: plan
    name: Plan z góry
    text: 'Tabelka wysokości słupków. Suma wszystkich liczb to liczba kostek w budowli.'
  - id: budowla
    name: Budowla
    text: 'Każdy słupek stoi dokładnie nad swoim polem planu.'
  - id: ukryte
    name: Ukryte kostki
    text: 'Kostki schowane za innymi i pod wyższymi piętrami. Też je liczymy!'
  - id: dopelnienie
    name: Brakujące kostki
    text: 'Tyle kostek trzeba dołożyć, żeby budowla stała się pełnym sześcianem.'
```

## Słowniczek

```flashcards
title: Najważniejsze pojęcia z rozdziału
cards:
  - { front: 'bryła (figura przestrzenna)', back: 'Figura zajmująca miejsce w przestrzeni – ma długość, szerokość i wysokość.' }
  - { front: 'prostopadłościan', back: 'Bryła o 6 prostokątnych ścianach (3 pary jednakowych), 12 krawędziach i 8 wierzchołkach.' }
  - { front: 'sześcian', back: 'Szczególny prostopadłościan, którego wszystkie 6 ścian to jednakowe kwadraty, a 12 krawędzi ma tę samą długość.' }
  - { front: 'podstawy i ściany boczne', back: 'W prostopadłościanie dwie równoległe ściany (dół i góra) to podstawy, a 4 ściany otaczające bryłę to ściany boczne.' }
  - { front: 'ostrosłup', back: 'Bryła z jedną podstawą (wielokątem) i trójkątnymi ścianami bocznymi zbiegającymi się w jednym czubku.' }
  - { front: 'siatka bryły', back: 'Płaska figura otrzymana po rozcięciu powierzchni bryły wzdłuż części krawędzi i rozłożeniu jej w jednym kawałku.' }
  - { front: '11 siatek sześcianu', back: 'Liczba wszystkich różnych siatek sześcianu (nie licząc obrotów i odbić): 6 typu 1–4–1, 3 typu 1–3–2, 1 typu 2–2–2 i 1 typu 3–3.' }
  - { front: 'plan budowli z góry', back: 'Tabela przedstawiająca podstawę budowli z góry – liczba w każdej kratce mówi, ile sześcianów stoi w tej kolumnie.' }
```

## Szybka rozgrzewka

```match
title: Połącz pojęcie lub bryłę z pasującą własnością
pairs:
  - { left: 'walec', right: '2 okrągłe podstawy, toczy się po linii prostej' }
  - { left: 'stożek', right: '1 okrągła podstawa i czubek, toczy się po łuku' }
  - { left: 'suma krawędzi sześcianu o krawędzi a', right: '12 · a' }
  - { left: 'liczba kostek w pełnym sześcianie 3×3×3', right: '27' }
  - { left: 'liczba skrzydełek do sklejenia zamkniętej siatki prostopadłościanu', right: '7' }
```

## Zadania mieszane

```quiz
title: Powtórka – osiem pytań
questions:
  - question: Która z wymienionych brył NIE ma żadnej płaskiej ściany?
    options:
      - text: 'kula'
        correct: true
      - text: 'walec'
        feedback: 'Walec ma dwie płaskie ściany (dwa koła).'
      - text: 'stożek'
        feedback: 'Stożek ma jedną płaską ścianę (koło).'
      - text: 'ostrosłup'
        feedback: 'Wszystkie ściany ostrosłupa są płaskie.'
  - question: 'Ile wynosi suma długości wszystkich krawędzi prostopadłościanu o wymiarach $10\text{ cm} \times 4\text{ cm} \times 3\text{ cm}$?'
    options:
      - text: '68 cm'
        correct: true
      - text: '17 cm'
        feedback: 'To suma tylko trzech krawędzi wychodzących z jednego wierzchołka. Pomnóż przez 4!'
      - text: '34 cm'
        feedback: 'Każda z trzech długości występuje 4 razy, nie 2 razy.'
      - text: '120 cm'
        feedback: 'Tu krawędzie dodajemy, a nie mnożymy ze sobą.'
    explanation: |
      Każda z trzech różnych długości krawędzi występuje w prostopadłościanie $4$ razy. Najpierw dodajemy te trzy długości:

      $$
      10 + 4 + 3 = 17\text{ cm}
      $$

      Następnie mnożymy sumę przez $4$:

      $$
      4 \cdot 17\text{ cm} = 68\text{ cm}
      $$
  - question: Szkielet sześcianu zrobiono z drutu o długości $96\text{ cm}$. Jaką długość ma jedna krawędź tego sześcianu?
    options:
      - text: '8 cm'
        correct: true
      - text: '12 cm'
        feedback: '12 to liczba krawędzi sześcianu, a $12 \cdot 12 = 144\text{ cm}$ – za dużo!'
      - text: '16 cm'
        feedback: '$96 : 6 = 16$, ale dzielimy przez 12 krawędzi, nie przez 6 ścian.'
      - text: '24 cm'
        feedback: '$96 : 4 = 24$, a sześcian ma 12 krawędzi.'
    explanation: 'Sześcian ma 12 równych krawędzi: $96 : 12 = 8\text{ cm}$.'
  - question: Które zdanie o sześcianie i prostopadłościanie jest FAŁSZYWE?
    options:
      - text: 'Sześcian ma więcej krawędzi niż prostopadłościan.'
        correct: true
      - text: 'Każdy sześcian jest prostopadłościanem.'
        feedback: 'To zdanie jest prawdziwe – kwadrat to szczególny prostokąt.'
      - text: 'W każdym wierzchołku prostopadłościanu spotykają się 3 krawędzie.'
        feedback: 'To zdanie jest prawdziwe (długość, szerokość i wysokość).'
      - text: 'Ściany przeciwległe prostopadłościanu są jednakowymi prostokątami.'
        feedback: 'To zdanie jest prawdziwe – tworzą 3 pary równych ścian.'
    explanation: 'Zarówno sześcian, jak i każdy inny prostopadłościan mają dokładnie po 12 krawędzi.'
  - question: Który układ 6 jednakowych kwadratów MOŻNA złożyć w sześcian?
    options:
      - text: 'schodki 2–2–2'
        correct: true
      - text: 'prostokąt 2×3'
        feedback: 'Blok 2×3 zawiera kwadrat 2×2 – czwarta ściana przy wierzchołku nałoży się na pierwszą.'
      - text: 'prosty pasek 1×6'
        feedback: 'Pasek 1×6 owinie boki podwójnie, zostawiając puste dno i górę.'
      - text: 'pasek 4 kwadratów z dwoma kwadratami po tej samej stronie'
        feedback: 'Dwa wieczka po tej samej stronie nałożą się na górze, a dół zostanie otwarty.'
  - question: 'Na siatce kostki do gry (krzyż) w poziomym pasku wpisano kolejno od lewej: 2, 1, 5, 6. Jaką liczbę trzeba wpisać na wieczku pod jedynką, jeśli na wieczku nad jedynką stoi 3?'
    options:
      - text: '4'
        correct: true
      - text: '6'
        feedback: 'Szóstka już jest na kostce (naprzeciwko 1).'
      - text: '5'
        feedback: 'Piątka już leży w pasku (naprzeciwko 2).'
      - text: '2'
        feedback: 'Suma oczek na ścianach przeciwległych kostki wynosi 7, a $3 + 2 = 5$.'
    explanation: 'Dwa wieczka po przeciwnych stronach paska leżą na złożonej kostce naprzeciwko siebie. Skoro jedno ma 3 oczka, to drugie musi mieć $7 - 3 = 4$ oczka.'
  - question: 'W siatce prostopadłościanu $9\text{ cm} \times 5\text{ cm} \times 2\text{ cm}$ boczna ściana o wymiarach $5\text{ cm} \times 2\text{ cm}$ jest doklejona do podstawy $9\text{ cm} \times 5\text{ cm}$. Którym bokiem powinna się z nią stykać?'
    options:
      - text: 'bokiem 5 cm'
        correct: true
      - text: 'bokiem 2 cm'
        feedback: 'Podstawa ma boki 9 cm i 5 cm – nie ma boku 2 cm, więc krawędzie nie będą do siebie pasować!'
      - text: 'bokiem 9 cm'
        feedback: 'Boczna ściana 5 cm × 2 cm nie ma boku o długości 9 cm.'
      - text: 'nie ma znaczenia, którym bokiem'
        feedback: 'W siatce prostopadłościanu stykające się krawędzie muszą mieć dokładnie taką samą długość.'
  - question: Zaznacz WSZYSTKIE poprawne stwierdzenia o budowlach z jednakowych sześcianów.
    multiple: true
    options:
      - text: 'Pod kostką na 2. piętrze (w trzeciej warstwie) stoją 2 ukryte kostki.'
        correct: true
      - text: 'Pełny sześcian 2×2×2 składa się z 8 kostek.'
        correct: true
      - text: 'Z 3 sześcianów da się ułożyć dokładnie 4 różne budowle.'
        feedback: 'Z 3 sześcianów powstają dokładnie 2 różne budowle: słupek 3×1 oraz litera L.'
      - text: 'Suma wszystkich liczb w planie z góry daje łączną liczbę kostek w budowli.'
        correct: true
    explanation: 'Każda liczba w planie z góry to wysokość kolumny kostek – ich suma daje całkowitą liczbę sześcianów w budowli.'
```

## Wyzwania z rozumowaniem

```reveal
title: Wyzwanie 1 – kartonowe pudełko Igi
prompt: 'Iga projektuje pudełko w kształcie prostopadłościanu o wymiarach $10\text{ cm} \times 8\text{ cm} \times 5\text{ cm}$. (a) Podaj wymiary wszystkich trzech par ścian pudełka. (b) Iga chce okleić każdą z 12 krawędzi kolorową taśmą. Ile centymetrów taśmy potrzebuje? (c) Ile skrzydełek do klejenia powinna dorysować na siatce tego pudełka?'
hint: '(a) Połącz wymiary 10, 8 i 5 w trzy różne pary. (b) Każda z trzech długości występuje 4 razy. (c) Odejmij od 12 krawędzi 5 zgięć.'
steps:
  - label: 'Podpunkt (a) – Trzy pary jednakowych ścian'
    text: 'Łączymy wymiary $10\text{ cm}$, $8\text{ cm}$ i $5\text{ cm}$ w trzy różne pary:'
    eq: '\begin{aligned} &2\text{ ściany: } 10\text{ cm} \times 8\text{ cm} \\ &2\text{ ściany: } 10\text{ cm} \times 5\text{ cm} \\ &2\text{ ściany: } 8\text{ cm} \times 5\text{ cm} \end{aligned}'
    op: 'Przechodzimy do podpunktu (b) – dodajemy trzy różne długości krawędzi'
    why: 'W prostopadłościanie po $4$ krawędzie mają każdą z trzech długości, więc najwygodniej dodać $10$, $8$ i $5$, a potem pomnożyć wynik przez $4$.'
  - label: 'Podpunkt (b) – Suma trzech różnych krawędzi'
    eq: '10\text{ cm} + 8\text{ cm} + 5\text{ cm} = 23\text{ cm}'
    op: 'Mnożymy tę sumę przez $4$'
    why: 'Każda z trzech długości występuje w prostopadłościanie dokładnie cztery razy ($4 \cdot 3 = 12$ krawędzi).'
  - label: 'Podpunkt (b) – Całkowita długość taśmy'
    eq: '4 \cdot 23\text{ cm} = 92\text{ cm}'
    note: 'Sprawdzenie osobno: $40\text{ cm} + 32\text{ cm} + 20\text{ cm} = 92\text{ cm}$.'
    op: 'Przechodzimy do podpunktu (c) – obliczamy liczbę skrzydełek na siatce'
    why: 'Siatka łączy $6$ ścian za pomocą $5$ zgięć, a pozostałe krawędzie trzeba skleić skrzydełkami.'
  - label: 'Podpunkt (c) – Liczba skrzydełek do klejenia'
    eq: '12 - 5 = 7'
result: '(a) Pary ścian: $10 \times 8\text{ cm}$, $10 \times 5\text{ cm}$ i $8 \times 5\text{ cm}$; (b) potrzeba **$92\text{ cm}$** taśmy; (c) trzeba dorysować **$7$ skrzydełek**.'
```

```reveal
title: Wyzwanie 2 – schodkowy zamek Franka
prompt: 'Franek zapisał swoją budowlę z kostek na planie z góry ($3 \times 3$ pola): rząd tylny: 3, 3, 2; rząd środkowy: 3, 2, 1; rząd przedni: 2, 1, 1. (a) Policz wszystkie kostki dwiema metodami: kolumnami i warstwami. (b) Ile kostek musi dołożyć Franek, aby jego zamek zamienił się w pełny sześcian $3 \times 3 \times 3$?'
hint: 'W metodzie warstw policz, ile pól ma wysokość co najmniej 1 (parter), co najmniej 2 (1. piętro) oraz równą 3 (2. piętro).'
steps:
  - label: 'Podpunkt (a) – Liczenie kolumnami (rzędami z planu)'
    text: 'Dodajemy liczby kostek w każdym z trzech rzędów planu:'
    eq: '\begin{aligned} \text{rząd tylny: } & 3 + 3 + 2 = 8 \\ \text{rząd środkowy: } & 3 + 2 + 1 = 6 \\ \text{rząd przedni: } & 2 + 1 + 1 = 4 \end{aligned}'
    op: 'Sumujemy wyniki ze wszystkich trzech rzędów'
    why: 'Każda kolumna stoi na innym polu planu, więc suma rzędów daje łączną liczbę kostek.'
  - eq: '8 + 6 + 4 = 18'
    op: 'Sprawdzamy wynik drugą metodą – warstwami (piętrami)'
    why: 'Na parterze stoi $9$ kostek (wszystkie pola), na $1.$ piętrze $6$ kostek (pola z $2$ lub $3$), a na $2.$ piętrze $3$ kostki (pola z $3$).'
  - label: 'Podpunkt (a) – Liczenie warstwami'
    eq: '9 + 6 + 3 = 18'
    note: 'Obie metody dały dokładnie ten sam wynik: $18$ kostek!'
    op: 'Przechodzimy do podpunktu (b) – obliczamy liczbę kostek w pełnym sześcianie'
    why: 'Żeby obliczyć brakujące kostki, najpierw wyznaczamy pojemność pełnego sześcianu $3 \times 3 \times 3$.'
  - label: 'Podpunkt (b) – Pełny sześcian $3 \times 3 \times 3$'
    eq: '3 \cdot 3 \cdot 3 = 27'
    op: 'Odejmujemy kostki, które już stoją w zamku'
    why: 'Różnica wskaże, ile kostek musi jeszcze dołożyć Franek.'
  - eq: '27 - 18 = 9'
result: '(a) Zamek składa się z **$18$ kostek** (zarówno kolumnami, jak i warstwami). (b) Do pełnego sześcianu $3 \times 3 \times 3$ Franek musi dołożyć **$9$ kostek**.'
```

## Podsumowanie

- Bryły dzielą się na te o płaskich ścianach (graniastosłupy – w tym prostopadłościan i sześcian – oraz ostrosłupy) i bryły zakrzywione, które potrafią się toczyć (walec, stożek, kula).
- Prostopadłościan i sześcian mają **6 ścian**, **12 krawędzi** i **8 wierzchołków**; sumę krawędzi prostopadłościanu liczymy jako $4 \cdot (a + b + c)$, a sześcianu jako $12 \cdot a$.
- Sześcian ma **11 poprawnych siatek**, a w siatce każdego prostopadłościanu stykające się po złożeniu krawędzie muszą mieć tę samą długość.
- W budowlach z sześcianów uwzględniamy ukryte kostki pod wyższymi piętrami, a najłatwiej policzyć je z **planu z góry** lub **warstwami**.
