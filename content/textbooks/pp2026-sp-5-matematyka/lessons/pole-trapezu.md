---
title: 'Pole trapezu'
requirements: ["kl4-6.4.14", "kl4-6.4.13"]
minutes: 45
status: szkic
goals:
  - wyprowadzisz wzór na pole trapezu przez złożenie dwóch identycznych trapezów w równoległobok,
  - obliczysz pole trapezu dowolnego, równoramiennego i prostokątnego (także obróconego na bok),
  - wyznaczysz brakującą wysokość lub podstawę trapezu, gdy znasz jego pole.
keywords: [pole trapezu, podstawy trapezu, wysokość trapezu, trapez prostokątny, trapez równoramienny]
---

## Składane ławki w kształcie trapezu

W szkolnej świetlicy Niny i Bartka stoją nowoczesne ławki, których blaty mają kształt **trapezu**: z przodu blat jest krótszy ($60\text{ cm}$), z tyłu szerszy ($100\text{ cm}$), a jego głębokość (wysokość trapezu) wynosi $50\text{ cm}$.

Na zajęcia plastyczne dzieci muszą złożyć z dwóch identycznych ławek jeden duży stół. Nina wpadła na genialny pomysł: obróciła drugą ławkę do góry nogami (o pół obrotu) i przysunęła ją do pierwszej ławki ukośnym bokiem. I co powstało? Jeden równy **równoległobok**!

To dokładnie ten sam pomysł, który daje nam bezbłędny wzór na pole każdego trapezu!

## Dwa identyczne trapezy tworzą równoległobok

```scene
model: matematyka/laboratorium-pol
title: Dwie ławki – jeden stół
caption: 'Obróć kopię trapezu suwakiem. Jedna kratka to 10 cm: blat ławki ma podstawy 100 cm i 60 cm oraz głębokość 50 cm.'
height: 460
params: { figura: trapez, a: 10, b: 6, h: 5, d: 2, kratka: 10, jedn: cm }
controls:
  - { id: ruch, label: Obróć kopię, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - { id: b, label: Górna podstawa b (w kratkach), type: slider, min: 0, max: 10, step: 1, value: 6 }
steps:
  - title: Blat ławki
    text: 'Trapez o podstawach $a = 100\text{ cm}$ i $b = 60\text{ cm}$ (niebieskie) i wysokości $h = 50\text{ cm}$ (fioletowa).'
    state: { ruch: 0, b: 6 }
  - title: Druga ławka
    text: 'Na blacie leży jego dokładna **kopia** (zielona).'
    focus: kopia
    state: { ruch: 0, b: 6 }
  - title: Obracamy kopię
    text: 'Kopia obraca się wokół środka prawego ramienia. Zatrzymaliśmy ją po $90^\circ$.'
    state: { ruch: 50, b: 6 }
  - title: Równoległobok
    text: 'Po obrocie o $180^\circ$ dwa trapezy tworzą **równoległobok**. Na dole leżą obok siebie podstawa $a$ i podstawa $b$ kopii.'
    state: { ruch: 100, b: 6 }
  - title: Podstawa a + b
    text: 'Równoległobok ma podstawę $a + b = 160\text{ cm}$ i wysokość $50\text{ cm}$: pole $8000\text{ cm}^2$. Jeden trapez to połowa – $4000\text{ cm}^2$.'
    focus: podstawa
    state: { ruch: 100, b: 6 }
  - title: Gdy b = 0
    text: 'Skurczmy górną podstawę do punktu. Trapez staje się **trójkątem**, a wzór daje $\frac{a \cdot h}{2}$.'
    state: { ruch: 100, b: 0 }
  - title: Gdy b = a
    text: 'A gdy górna podstawa jest równa dolnej, trapez jest **równoległobokiem** i wzór daje $\frac{2a \cdot h}{2} = a \cdot h$.'
    state: { ruch: 0, b: 10 }
parts:
  - id: podstawa
    name: Podstawy a i b
    text: 'Dwa równoległe boki trapezu. Po złożeniu dwóch trapezów leżą obok siebie i tworzą podstawę $a + b$.'
  - id: wysokosc
    name: Wysokość h
    text: 'Odcinek prostopadły do obu podstaw. Równoległobok ma tę samą wysokość co trapez.'
  - id: kopia
    name: Kopia trapezu
    text: 'Identyczny trapez obrócony o $180^\circ$ wokół środka ramienia.'
  - id: wzor
    name: Rachunek
    text: 'Dwa trapezy to $(a + b) \cdot h$, jeden to połowa: $P = \frac{(a + b) \cdot h}{2}$.'
```

```steps
title: Wyprowadzamy wzór na pole trapezu bez wkuwania
steps:
  - icon: ⏢
    text: 'Weź dowolny trapez o dwóch równoległych podstawach $a$ (dłuższej) i $b$ (krótszej) oraz wysokości $h$.'
  - icon: ✂️
    text: 'Zrób dokładną kopię tego trapezu – drugi, identyczny trapez.'
  - icon: 🔄
    text: 'Obróć kopię do góry nogami (o $180^\circ$) i przyłóż ją do pierwszego trapezu wzdłuż jednego z ramion.'
  - icon: ▱
    text: 'Pamiętasz z poprzedniego rozdziału? Kąty przy ramieniu trapezu sumują się do $180^\circ$, więc podstawy obu trapezów układają się w **jedną prostą linię**! Powstaje **równoległobok**.'
  - icon: 📏
    text: 'Jakie wymiary ma ten równoległobok? Na dole styka się długa podstawa $a$ z krótką podstawą $b$, więc cała podstawa równoległoboku ma długość **$(a + b)$**! Wysokość nadal wynosi **$h$**.'
  - title: Gotowy wzór na pole trapezu!
    text: 'Pole całego równoległoboku wynosi $(a + b) \cdot h$. Ponieważ złożyliśmy go z dwóch identycznych trapezów, pole **jednego trapezu** to dokładnie połowa: $P = \frac{(a + b) \cdot h}{2}$.'
done: Teraz wzór na trapez ma 100% sensu!
```

```derivation
title: 'Przykład – pole jednej ławki Niny i Bartka'
intro: 'Blat ławki ma podstawy $a = 100\text{ cm}$ i $b = 60\text{ cm}$ oraz wysokość $h = 50\text{ cm}$.'
steps:
  - label: 'Krok 1 – Podstawienie danych do wzoru'
    eq: 'P = \frac{(100 + 60) \cdot 50}{2}'
    op: 'Dodajemy długości obu podstaw w nawiasie'
    why: 'Zgodnie z kolejnością działań najpierw wyznaczamy sumę obu podstaw równoległoboku złożonego z dwóch ławek.'
  - label: 'Krok 2 – Suma podstaw w liczniku'
    eq: 'P = \frac{160 \cdot 50}{2}'
    op: 'Skracamy $160$ przez $2$'
    why: 'Liczba $160$ jest parzysta, więc dzielimy ją przez $2$ od razu ($160 : 2 = 80$), aby liczyć w pamięci na mniejszych liczbach.'
  - label: 'Krok 3 – Obliczenie pola blatu'
    eq: 'P = 80 \cdot 50 = 4000\text{ cm}^2'
result: 'Pole jednej ławki wynosi **$4000\text{ cm}^2$**.'
```

```callout
kind: zapamietaj
title: Wzór na pole trapezu
text: |
  Pole trapezu o równoległych podstawach $a$ i $b$ oraz wysokości $h$ wynosi:

  $$
  P = \frac{(a + b) \cdot h}{2}
  $$

  Pamiętaj o **nawiasie**! Najpierw **dodajemy** obie podstawy, potem wynik mnożymy przez wysokość $h$, a na końcu dzielimy przez $2$ (lub skracamy przez $2$ parzysty czynnik).
```

```callout
kind: ciekawostka
title: Jeden wzór, który zna całą rodzinę figur!
text: |
  Spójrz, co się dzieje ze wzorem $P = \frac{(a + b) \cdot h}{2}$, gdy zmieniamy górną podstawę $b$:

  - Jeśli górna podstawa jest równa dolnej ($b = a$), trapez staje się **równoległobokiem**: wyrażenie $\frac{(a + a) \cdot h}{2}$ daje $\frac{2a \cdot h}{2}$, czyli po skróceniu dwójek dokładnie $a \cdot h$!
  - Jeśli górna podstawa skurczy się do punktu ($b = 0$), trapez zamienia się w **trójkąt**, a wzór daje $\frac{(a + 0) \cdot h}{2} = \frac{a \cdot h}{2}$!

  Wszystkie wzory na pola wielokątów tworzą jedną spójną rodzinę!
```

## Na jakie pułapki trzeba uważać?

```callout
kind: uwaga
title: Trzy pułapki w zadaniach z trapezem
text: |
  1. **Dodawaj TYLKO podstawy (boki równoległe!), nigdy ramion!** Na rysunku często podana jest długość ukośnego ramienia jako zmyłka – jest potrzebna do obwodu, ale NIE do pola.
  2. **Trapez może leżeć „na boku”!** Jeśli dwa równoległe boki są pionowe, to właśnie one są podstawami $a$ i $b$, a pozioma odległość między nimi to wysokość $h$.
  3. **W trapezie prostokątnym** ramię prostopadłe do obu podstaw od razu pełni rolę wysokości $h$!
```

```order
title: Kolejność kroków przy obliczaniu pola trapezu
task: Ułóż kroki w prawidłowej kolejności, aby bezbłędnie policzyć pole dowolnego trapezu.
items:
  - 'Znajdź parę boków równoległych (podstawy $a$ i $b$) oraz wysokość $h$ prostopadłą do nich.'
  - 'Upewnij się, że wszystkie trzy długości są w tej samej jednostce.'
  - 'Oblicz sumę długości obu podstaw: $(a + b)$.'
  - 'Pomnóż sumę podstaw przez wysokość $h$ i podziel wynik przez $2$ (możesz najpierw skrócić przez $2$).'
  - 'Zapisz wynik z jednostką kwadratową (np. $\text{cm}^2$ lub $\text{m}^2$).'
```

## Zagadka w drugą stronę: znam pole, szukam wysokości albo podstawy

Każdą zagadkę odwrotną w trapezie rozwiązujemy dokładnie tak samo jak w trójkącie: **najpierw podwajamy pole**, wracając w myślach do całego równoległoboku złożonego z dwóch trapezów!

```derivation
title: 'Przykład 1 – szukamy wysokości trapezu ($h$)'
intro: 'Trapez ma podstawy $a = 9\text{ cm}$ i $b = 5\text{ cm}$ oraz pole $P = 42\text{ cm}^2$. Ile wynosi jego wysokość?'
steps:
  - label: 'Krok 1 – Podwojenie pola trapezu'
    text: 'Dwa takie trapezy tworzą razem równoległobok o polu dwa razy większym.'
    eq: '2 \cdot 42\text{ cm}^2 = 84\text{ cm}^2'
    op: 'Dodajemy obie podstawy trapezu'
    why: 'Podstawa powstałego równoległoboku to suma podstaw $a + b$.'
  - label: 'Krok 2 – Podstawa równoległoboku ($a + b$)'
    eq: 'a + b = 9\text{ cm} + 5\text{ cm} = 14\text{ cm}'
    op: 'Dzielimy podwojone pole przez sumę podstaw ($14\text{ cm}$)'
    why: 'Skoro pole równoległoboku to podstawa razy wysokość, dzielenie od razu wyznacza szukaną wysokość $h$.'
  - label: 'Krok 3 – Wyznaczenie wysokości'
    eq: 'h = 84 : 14 = 6\text{ cm}'
    note: 'Sprawdzenie: suma podstaw to $14\text{ cm}$, więc pole trapezu wynosi $\frac{14 \cdot 6}{2} = 42\text{ cm}^2$. Zgadza się!'
result: 'Wysokość tego trapezu wynosi **$6\text{ cm}$**.'
```

```derivation
title: 'Przykład 2 – szukamy brakującej podstawy trapezu ($b$)'
intro: 'Trapez ma pole $P = 35\text{ cm}^2$, wysokość $h = 5\text{ cm}$ i dłuższą podstawę $a = 10\text{ cm}$. Jaka jest długość krótszej podstawy $b$?'
steps:
  - label: 'Krok 1 – Podwojenie pola trapezu'
    text: 'Wracamy do całego równoległoboku złożonego z dwóch takich trapezów.'
    eq: '2 \cdot 35\text{ cm}^2 = 70\text{ cm}^2'
    op: 'Dzielimy podwojone pole przez wysokość ($5\text{ cm}$)'
    why: 'Otrzymamy w ten sposób długość podstawy całego równoległoboku, czyli sumę obu podstaw trapezu ($a + b$).'
  - label: 'Krok 2 – Suma obu podstaw ($a + b$)'
    eq: 'a + b = 70 : 5 = 14\text{ cm}'
    op: 'Odejmujemy znaną dłuższą podstawę ($a = 10\text{ cm}$)'
    why: 'Skoro obie podstawy razem mają $14\text{ cm}$, a jedna ma $10\text{ cm}$, odejmowanie wskaże drugą podstawę.'
  - label: 'Krok 3 – Wyznaczenie krótszej podstawy'
    eq: 'b = 14 - 10 = 4\text{ cm}'
    note: 'Sprawdzenie: dla podstaw $10\text{ cm}$ i $4\text{ cm}$ (suma $14\text{ cm}$) pole wynosi $\frac{14 \cdot 5}{2} = 35\text{ cm}^2$. Brawo!'
result: 'Krótsza podstawa trapezu ma długość **$4\text{ cm}$**.'
```

## Poćwicz obliczenia

```match
title: Połącz trapez z jego polem
pairs:
  - { left: 'podstawy 8 cm i 4 cm, wysokość 5 cm', right: '30 cm²' }
  - { left: 'podstawy 11 cm i 5 cm, wysokość 6 cm', right: '48 cm²' }
  - { left: 'podstawy 7 m i 3 m, wysokość 4,5 m', right: '22,5 m²' }
  - { left: 'trapez prostokątny: podstawy 9 cm i 6 cm, prostopadłe ramię 4 cm', right: '30 cm² (również!)' }
  - { left: 'podstawy 1 dm i 6 cm, wysokość 5 cm', right: '40 cm²' }
```

```reveal
title: Zadanie 1 – jedna połowa dachu altanki (z nadmiarową daną!)
prompt: |
  Każda z czterech ścianek dachu ogrodowej altanki ma kształt trapezu równoramiennego. Dolna krawędź (podstawa) ma $4\text{ m}$, górna krawędź ma $1{,}6\text{ m}$, ukośne ramię ma $2{,}5\text{ m}$, a wysokość trapezu wynosi $2\text{ m}$. Jakie pole ma jedna taka ścianka dachu?
hint: 'Uważaj! Długość ukośnego ramienia ($2{,}5\text{ m}$) nie jest wysokością trapezu! Do wzoru weź tylko obie równoległe podstawy i wysokość.'
intro: 'Wypisujemy potrzebne dane: $a = 4\text{ m}$, $b = 1{,}6\text{ m}$, $h = 2\text{ m}$ (ukośne ramię $2{,}5\text{ m}$ pomijamy przy obliczaniu pola).'
steps:
  - label: 'Krok 1 – Podstawienie danych do wzoru na pole trapezu'
    eq: 'P = \frac{(4 + 1{,}6) \cdot 2}{2}'
    op: 'Dodajemy długości obu podstaw w nawiasie'
    why: 'Najpierw obliczamy sumę podstaw w nawiasie: $4 + 1{,}6 = 5{,}6$.'
  - label: 'Krok 2 – Suma podstaw w liczniku'
    eq: 'P = \frac{5{,}6 \cdot 2}{2}'
    op: 'Skracamy dwójkę w liczniku z dwójką w mianowniku'
    why: 'Mnożenie przez $2$ i dzielenie przez $2$ wzajemnie się znoszą, więc od razu dostajemy gotowy wynik.'
  - label: 'Krok 3 – Pole jednej ścianki dachu'
    eq: 'P = 5{,}6\text{ m}^2'
result: 'Jedna ścianka dachu ma pole **$5{,}6\text{ m}^2$**.'
```

```reveal
title: Zadanie 2 – trapez prostokątny z różnymi jednostkami
prompt: |
  Nina wycięła z kartonu trapez prostokątny o podstawach długości $1{,}4\text{ dm}$ i $6\text{ cm}$. Ramię prostopadłe do podstaw ma długość $8\text{ cm}$, a drugie (ukośne) ramię ma $10\text{ cm}$. Oblicz pole i obwód tej figury w centymetrach (i centymetrach kwadratowych).
hint: 'Najpierw zamień $1{,}4\text{ dm}$ na centymetry ($1\text{ dm} = 10\text{ cm}$). Do pola użyj ramienia prostopadłego jako wysokości, a do obwodu dodaj wszystkie cztery boki!'
steps:
  - label: 'Krok 1 – Zamiana jednostek na centymetry'
    text: 'Ponieważ $1\text{ dm} = 10\text{ cm}$, zamieniamy dłuższą podstawę na centymetry. Pozostałe boki to $b = 6\text{ cm}$, $h = 8\text{ cm}$ oraz ramię ukośne $c = 10\text{ cm}$.'
    eq: 'a = 1{,}4\text{ dm} = 14\text{ cm}'
    op: 'Podstawiamy wymiary w centymetrach do wzoru na pole'
    why: 'W trapezie prostokątnym ramię prostopadłe do podstaw ($8\text{ cm}$) jest gotową wysokością $h$.'
  - label: 'Krok 2 – Wzór na pole trapezu'
    eq: 'P = \frac{(14 + 6) \cdot 8}{2}'
    op: 'Obliczamy sumę podstaw w nawiasie'
    why: 'Dodajemy obie równoległe podstawy: $14 + 6 = 20$.'
  - label: 'Krok 3 – Suma podstaw w liczniku'
    eq: 'P = \frac{20 \cdot 8}{2}'
    op: 'Skracamy $20$ przez $2$'
    why: 'Dzielenie parzystej liczby $20$ przez $2$ od razu upraszcza rachunek do prostego mnożenia $10 \cdot 8$.'
  - label: 'Krok 4 – Pole trapezu'
    eq: 'P = 10 \cdot 8 = 80\text{ cm}^2'
    op: 'Dodajemy wszystkie cztery boki, aby obliczyć obwód'
    why: 'Do obwodu wliczamy wszystkie boki dookoła figury – również ukośne ramię długości $10\text{ cm}$.'
  - label: 'Krok 5 – Obwód trapezu'
    eq: '\text{Obw} = 14 + 6 + 8 + 10 = 38\text{ cm}'
result: 'Pole trapezu wynosi **$80\text{ cm}^2$**, a jego obwód to **$38\text{ cm}$**.'
```

```reveal
title: Zadanie 3 – brakująca podstawa grządki
prompt: |
  Bartek pomaga zaplanować grządkę warzywną w kształcie trapezu o polu $36\text{ m}^2$ i wysokości $4\text{ m}$. Dłuższy z dwóch równoległych boków grządki ma $11\text{ m}$. Jaką długość ma krótsza podstawa?
hint: 'Podwój pole trapezu, podziel przez wysokość $4\text{ m}$, a dostaniesz sumę obu podstaw ($a + b$). Potem odejmij znaną podstawę $11\text{ m}$!'
steps:
  - label: 'Krok 1 – Podwojenie pola grządki'
    text: 'Dwie jednakowe grządki utworzyłyby równoległobok o dwa razy większym polu.'
    eq: '2 \cdot 36\text{ m}^2 = 72\text{ m}^2'
    op: 'Dzielimy podwojone pole przez wysokość ($4\text{ m}$)'
    why: 'Otrzymamy w ten sposób podstawę całego równoległoboku, czyli sumę obu podstaw grządki ($a + b$).'
  - label: 'Krok 2 – Suma obu podstaw ($a + b$)'
    eq: 'a + b = 72 : 4 = 18\text{ m}'
    op: 'Odejmujemy znaną dłuższą podstawę ($11\text{ m}$)'
    why: 'Różnica między sumą obu podstaw a znanym dłuższym bokiem da długość krótszej podstawy $b$.'
  - label: 'Krok 3 – Wyznaczenie krótszej podstawy'
    eq: 'b = 18 - 11 = 7\text{ m}'
    note: 'Sprawdzenie: dla podstaw $11\text{ m}$ i $7\text{ m}$ (suma $18\text{ m}$) pole wynosi $\frac{18 \cdot 4}{2} = 36\text{ m}^2$. Zgadza się!'
result: 'Krótsza podstawa grządki ma długość **$7\text{ m}$**.'
```

## Sprawdź się

```quiz
title: Pole trapezu – pięć pytań
questions:
  - question: 'Ile wynosi pole trapezu o podstawach $12\text{ cm}$ i $8\text{ cm}$ oraz wysokości $5\text{ cm}$?'
    options:
      - text: '$50\text{ cm}^2$'
        correct: true
      - text: '$100\text{ cm}^2$'
        feedback: '$100\text{ cm}^2$ to pole równoległoboku złożonego z dwóch takich trapezów. Nie zapomnij podzielić przez $2$!'
      - text: '$480\text{ cm}^2$'
        feedback: 'Podstawy trapezu dodajemy ($12 + 8$), a nie mnożymy!'
      - text: '$32\text{ cm}^2$'
        feedback: 'Pamiętaj o nawiasie! Najpierw dodaj $12 + 8 = 20$, dopiero potem mnóż przez $5$ i dziel przez $2$.'
    explanation: |
      Podstawiamy dane do wzoru i dodajemy obie podstawy w nawiasie:

      $$
      P = \frac{(12 + 8) \cdot 5}{2}
      $$

      $$
      P = \frac{20 \cdot 5}{2}
      $$

      Skracamy $20$ przez $2$ i mnożymy:

      $$
      P = 10 \cdot 5 = 50\text{ cm}^2
      $$
  - question: 'Trapez równoramienny ma podstawy $10\text{ cm}$ i $6\text{ cm}$, ramię $5\text{ cm}$ oraz wysokość $4\text{ cm}$. Jakie jest jego pole?'
    options:
      - text: '$32\text{ cm}^2$'
        correct: true
      - text: '$40\text{ cm}^2$'
        feedback: 'Użyto ramienia $5\text{ cm}$ zamiast wysokości $4\text{ cm}$! Do pola zawsze bierzemy wysokość.'
      - text: '$64\text{ cm}^2$'
      - text: '$26\text{ cm}^2$'
    explanation: |
      Ramię $5\text{ cm}$ nie jest potrzebne do obliczenia pola. Podstawiamy podstawy i wysokość:

      $$
      P = \frac{(10 + 6) \cdot 4}{2}
      $$

      Dodajemy podstawy ($16$) i skracamy $4$ przez $2$:

      $$
      P = 16 \cdot 2 = 32\text{ cm}^2
      $$
  - question: 'Dlaczego we wzorze na pole trapezu pojawia się dzielenie przez $2$?'
    options:
      - text: 'Ponieważ z dwóch identycznych trapezów można złożyć równoległobok o podstawie $(a + b)$ i wysokości $h$.'
        correct: true
      - text: 'Ponieważ trapez ma dwa ramiona.'
        feedback: 'Dzielenie przez $2$ wynika z tego, że jeden trapez to połowa równoległoboku złożonego z dwóch takich trapezów.'
      - text: 'Ponieważ w każdym trapezie są dwa kąty proste.'
      - text: 'Ponieważ każda figura z czterema bokami ma dzielenie przez $2$ we wzorze na pole.'
  - question: 'Pole trapezu wynosi $27\text{ cm}^2$, a jego podstawy mają długości $7\text{ cm}$ i $2\text{ cm}$. Ile wynosi wysokość tego trapezu?'
    options:
      - text: '$6\text{ cm}$'
        correct: true
      - text: '$3\text{ cm}$'
        feedback: 'Sprawdź: gdyby $h = 3\text{ cm}$, to $P = \frac{(7+2)\cdot 3}{2} = 13{,}5\text{ cm}^2$. Pamiętaj, aby najpierw podwoić pole!'
      - text: '$9\text{ cm}$'
      - text: '$18\text{ cm}$'
    explanation: |
      Najpierw podwajamy pole trapezu, wracając do całego równoległoboku:

      $$
      2 \cdot 27\text{ cm}^2 = 54\text{ cm}^2
      $$

      Obliczamy sumę obu podstaw:

      $$
      7\text{ cm} + 2\text{ cm} = 9\text{ cm}
      $$

      Dzielimy podwojone pole przez sumę podstaw:

      $$
      h = 54 : 9 = 6\text{ cm}
      $$
  - question: 'Trapez stoi „na boku”: jego pionowe równoległe boki mają $7\text{ cm}$ i $3\text{ cm}$, a pozioma odległość między nimi wynosi $6\text{ cm}$. Jakie jest jego pole?'
    options:
      - text: '$30\text{ cm}^2$'
        correct: true
      - text: '$60\text{ cm}^2$'
        feedback: 'Nie zapomnij podzielić przez $2$!'
      - text: '$27\text{ cm}^2$'
      - text: '$21\text{ cm}^2$'
    explanation: |
      Podstawy (boki równoległe) to $7\text{ cm}$ i $3\text{ cm}$, a wysokość to $6\text{ cm}$:

      $$
      P = \frac{(7 + 3) \cdot 6}{2}
      $$

      Dodajemy podstawy ($10$) i skracamy $6$ przez $2$:

      $$
      P = 10 \cdot 3 = 30\text{ cm}^2
      $$
```

## Podsumowanie

- Z dwóch identycznych trapezów można złożyć równoległobok o podstawie $(a + b)$ i wysokości $h$, dlatego pole jednego trapezu wynosi **$P = \frac{(a + b) \cdot h}{2}$**.
- Zawsze dodawaj **tylko dwa boki równoległe (podstawy)** – nigdy nie wstawiaj ukośnych ramion ani jako podstawy, ani jako wysokości!
- W **trapezie prostokątnym** ramię prostopadłe do podstaw jest gotową wysokością $h$.
- Szukając brakującej wysokości lub podstawy ze znanego pola, **najpierw pomnóż pole przez $2$**, aby wrócić do całego równoległoboku.
