---
title: 'Powtórka: figury na płaszczyźnie'
requirements: []
minutes: 45
status: szkic
goals:
  - uporządkujesz pojęcia od punktu i prostych aż po wielokąty, obwody, koło i okrąg,
  - sprawdzisz, co już opanowane świetnie, a co warto jeszcze poćwiczyć przed sprawdzianem,
  - rozwiążesz zadania łączące kilka tematów z całego rozdziału.
keywords: [powtórka, prosta, odcinek, proste prostopadłe, proste równoległe, kąt, wielokąt, prostokąt, kwadrat, obwód, koło, okrąg]
---

## Mapa rozdziału

Za Tobą cała podróż po figurach na płaszczyźnie! Sprawdź na mapie, jak wszystkie elementy łączą się ze sobą w jedną całość.

```steps
title: Co już wiesz o figurach na płaszczyźnie?
steps:
  - icon: '📏'
    text: '**Punkt, prosta, półprosta, odcinek**: prosta nie ma końców, półprosta ma jeden początek, a odcinek ma dwa końce i można zmierzyć jego długość.'
  - icon: '➕'
    text: '**Proste prostopadłe i równoległe**: prostopadłe ($a \perp b$) tworzą kąt prosty, a równoległe ($a \parallel b$) nigdy się nie przecinają i wszędzie są jednakowo oddalone.'
  - icon: '📐'
    text: '**Kąty**: od małego ostrego przez prosty, rozwarty i półpełny aż do wklęsłego i pełnego. Kąt ma wierzchołek i dwa ramiona (półproste).'
  - icon: '🔷'
    text: '**Wielokąty**: nazwa mówi o liczbie boków i wierzchołków. Odcinek łączący dwa niesąsiednie wierzchołki to przekątna.'
  - icon: '⬜'
    text: '**Prostokąt i kwadrat**: prostokąt ma cztery kąty proste, a kwadrat dodatkowo cztery równe boki. Każdy kwadrat jest prostokątem!'
  - icon: '🚶'
    text: '**Obwód wielokąta**: suma długości wszystkich boków (zawsze w tej samej jednostce!). W prostokącie $2 \cdot (a + b)$, w kwadracie $4 \cdot a$.'
  - icon: '⭕'
    text: '**Koło i okrąg**: okrąg to sam brzeg (hula-hop), koło to brzeg z wnętrzem (moneta). Najdłuższa cięciwa to średnica: $d = 2 \cdot r$.'
done: Do powtórki!
```

Wiele pojęć z rozdziału – proste prostopadłe i równoległe, kąt prosty, przekątne, obwód – spotyka się w jednej figurze: w prostokącie. Przypomnij je sobie na prostokątach o obwodzie 20 cm z zadania Igora.

```scene
model: matematyka/wielokaty
title: 'Przypomnij sobie w obrazie: prostokąt i kwadrat'
caption: Wybierz własność, a scena ją podświetli. Suwakami zmienisz długości boków, a ostatnim suwakiem pochylisz boki.
height: 440
params: { tryb: prostokat }
controls:
  - { id: a, label: Bok AB, type: slider, min: 1, max: 8, step: 1, value: 8, unit: cm }
  - { id: b, label: Bok AD, type: slider, min: 1, max: 6, step: 1, value: 2, unit: cm }
  - id: wlasnosc
    label: Pokaż
    type: choice
    options: [{ value: katy-proste, label: kąty }, { value: boki-rownolegle, label: równoległe }, { value: boki-rowne, label: równe }, { value: przekatne, label: przekątne }]
  - { id: przechyl, label: Pochyl boki, type: slider, min: 0, max: 30, step: 5, value: 0, unit: "°" }
steps:
  - title: Sąsiednie boki – prostopadłe
    text: 'Prostokąt **8 cm na 2 cm**. Sąsiednie boki spotykają się pod **kątem prostym** – są prostopadłe. Kąty proste są wszystkie cztery.'
    state: { a: 8, b: 2, wlasnosc: katy-proste, przechyl: 0 }
    focus: katy-proste
  - title: Przeciwległe – równoległe i równe
    text: 'Prostokąt **7 cm na 3 cm**. Boki naprzeciw siebie są równoległe i równe, więc obwód to $2 \cdot (7 + 3) = 20$ cm – tyle samo co przy 8 cm na 2 cm.'
    state: { a: 7, b: 3, wlasnosc: boki-rowne, przechyl: 0 }
  - title: Kwadrat to też prostokąt
    text: '**5 cm na 5 cm** – wszystkie boki równe, kąty nadal proste. Obwód $4 \cdot 5 = 20$ cm. Przekątne są równe, dzielą się na połowy i w kwadracie przecinają się **pod kątem prostym**.'
    state: { a: 5, b: 5, wlasnosc: przekatne, przechyl: 0 }
  - title: 'Pułapka: równe boki to za mało'
    text: 'Pochylamy boki. Każdy nadal ma 5 cm i obwód wciąż wynosi 20 cm, ale kąty **przestały być proste** – to już nie kwadrat ani prostokąt.'
    state: { a: 5, b: 5, wlasnosc: katy-proste, przechyl: 25 }
parts:
  - id: katy-proste
    name: Kąty proste
    text: 'Wszystkie cztery kąty prostokąta są proste – sąsiednie boki są prostopadłe.'
  - id: boki-rownolegle
    name: Boki równoległe
    text: 'Boki przeciwległe są równoległe – nigdy się nie przetną.'
  - id: boki-rowne
    name: Boki równe
    text: 'Boki przeciwległe mają tę samą długość, dlatego obwód to $2 \cdot (a + b)$.'
  - id: przekatne
    name: Przekątne
    text: 'Łączą niesąsiednie wierzchołki. W prostokącie są równe i dzielą się na połowy.'
  - id: srodek
    name: Punkt S
    text: 'Punkt przecięcia przekątnych – środek prostokąta.'
```

## Słowniczek pojęć

Kliknij fiszkę, aby sprawdzić, czy pamiętasz dokładne znaczenie każdego pojęcia.

```flashcards
title: Najważniejsze pojęcia z rozdziału
cards:
  - { front: 'odcinek a półprosta', back: 'Odcinek ma dwa końce i stałą długość. Półprosta ma tylko początek i ciągnie się w jedną stronę bez końca.' }
  - { front: 'proste prostopadłe (⊥)', back: 'Dwie proste, które przecinają się pod kątem prostym (jak krawędzie kartki albo ramiona ekierki).' }
  - { front: 'proste równoległe (∥)', back: 'Dwie proste na płaszczyźnie, które nie mają punktu wspólnego (jak tory kolejowe) albo pokrywają się.' }
  - { front: 'kąt półpełny i kąt pełny', back: 'Kąt półpełny to pół obrotu (ramiona tworzą linię prostą). Kąt pełny to cały obrót ramienia dookoła wierzchołka.' }
  - { front: 'przekątna wielokąta', back: 'Odcinek łączący dwa niesąsiednie wierzchołki wielokąta. Trójkąt nie ma przekątnych, a czworokąt ma dwie.' }
  - { front: 'dlaczego kwadrat jest prostokątem?', back: 'Bo ma cztery boki i cztery kąty proste – spełnia więc każdy warunek z definicji prostokąta.' }
  - { front: 'okrąg a koło', back: 'Okrąg to wyłącznie linia brzegu (środek S do niego nie należy). Koło to okrąg razem z całym jego wnętrzem.' }
  - { front: 'cięciwa i średnica', back: 'Cięciwa łączy dwa punkty na okręgu. Średnica to najdłuższa cięciwa, która przechodzi przez środek i wynosi dwa promienie.' }
```

## Szybkie skojarzenia

Połącz symbol lub krótkie hasło z właściwym opisem.

```match
title: Połącz pojęcia z całego rozdziału
pairs:
  - { left: 'zapis a ⊥ b', right: 'prosta a jest prostopadła do prostej b' }
  - { left: 'zapis a ∥ b', right: 'prosta a jest równoległa do prostej b' }
  - { left: 'kąt większy od prostego, a mniejszy od półpełnego', right: 'kąt rozwarty' }
  - { left: 'najdłuższa cięciwa w okręgu', right: 'średnica (równa dwóm promieniom)' }
  - { left: 'czworokąt o czterech kątach prostych', right: 'prostokąt (w tym także kwadrat)' }
  - { left: 'suma długości wszystkich boków wielokąta', right: 'obwód wielokąta' }
```

## Zadania mieszane

Sprawdź się w ośmiu pytaniach przekrojowych z całego rozdziału!

```quiz
title: Powtórka – osiem pytań
questions:
  - question: Którą z tych figur można zmierzyć linijką i podać jej dokładną długość?
    options:
      - text: Odcinek
        correct: true
      - text: Prosta
        feedback: Prosta nie ma końca w żadną stronę.
      - text: Półprosta
        feedback: Półprosta ma początek, ale z drugiej strony ciągnie się w nieskończoność.
      - text: Żadną z nich
  - question: Jaką parę tworzą sąsiednie boki prostokąta?
    options:
      - text: Odcinki prostopadłe
        correct: true
      - text: Odcinki równoległe
        feedback: Równoległe są boki przeciwległe, a sąsiednie spotykają się pod kątem prostym.
      - text: Przekątne
      - text: Cięciwy
  - question: Który kąt jest większy od kąta półpełnego, ale mniejszy od kąta pełnego?
    options:
      - text: Kąt wklęsły
        correct: true
      - text: Kąt rozwarty
        feedback: Kąt rozwarty jest mniejszy od półpełnego.
      - text: Kąt ostry
        feedback: Kąt ostry jest nawet mniejszy od kąta prostego.
      - text: Kąt prosty
  - question: Ile przekątnych ma każdy czworokąt?
    options:
      - text: '2'
        correct: true
      - text: '4'
        feedback: Cztery to liczba boków i wierzchołków, a przekątne łączą dwie pary przeciwległych wierzchołków.
      - text: '1'
      - text: '0'
        feedback: Zero przekątnych ma trójkąt.
  - question: Jaki jest obwód prostokąta o bokach 1 dm 2 cm oraz 8 cm?
    options:
      - text: '40 cm'
        correct: true
      - text: '20 cm'
        feedback: 20 cm to tylko połowa obwodu (jeden dłuższy i jeden krótszy bok).
      - text: '22 cm'
        feedback: 'Pamiętaj, że $1\text{ dm } 2\text{ cm} = 12\text{ cm}$.'
      - text: '96 cm'
    explanation: |
      Najpierw zamieniamy wszystkie długości na centymetry:

      $$
      1\text{ dm } 2\text{ cm} = 12\text{ cm}
      $$

      Dodajemy dwa sąsiednie boki prostokąta:

      $$
      12\text{ cm} + 8\text{ cm} = 20\text{ cm}
      $$

      Mnożymy połowę obwodu przez $2$:

      $$
      2 \cdot 20\text{ cm} = 40\text{ cm}
      $$
  - question: Obwód kwadratu wynosi 28 cm. Ile wynosi długość jednego boku tego kwadratu?
    options:
      - text: '7 cm'
        correct: true
      - text: '14 cm'
        feedback: Podziel przez 4 równe boki, a nie przez 2.
      - text: '6 cm'
      - text: '112 cm'
  - question: 'Okrąg ma środek $S$ i średnicę 12 cm. Punkt $K$ leży w odległości 6 cm od środka $S$. Gdzie leży punkt $K$?'
    options:
      - text: Dokładnie na okręgu (i należy też do koła).
        correct: true
      - text: Wewnątrz koła, ale poza okręgiem.
        feedback: Uwaga – podano średnicę 12 cm, więc promień ma dokładnie 6 cm!
      - text: Na zewnątrz koła.
      - text: 'W samym środku $S$.'
    explanation: 'Skoro średnica wynosi 12 cm, to promień ma $12 : 2 = 6\text{ cm}$. Punkt odległy o 6 cm od środka leży dokładnie na okręgu.'
  - question: Zaznacz wszystkie zdania prawdziwe.
    multiple: true
    options:
      - text: Każdy kwadrat jest prostokątem.
        correct: true
      - text: Przekątne kwadratu przecinają się pod kątem prostym.
        correct: true
      - text: 'Środek $S$ należy do okręgu o środku $S$.'
        feedback: Środek należy do koła, ale nie leży na okręgu.
      - text: Każda średnica okręgu jest jego cięciwą.
        correct: true
```

## Zadania z rozumowaniem

Zanim odsłonisz odpowiedź, spróbuj zapisać własny pomysł na kartce!

```reveal
title: Zadanie z rozumowaniem 1 – dwa różne prostokąty o takim samym obwodzie
prompt: 'Igor mówi: „Jeśli dwa prostokąty mają jednakowy obwód 20 cm, to muszą mieć dokładnie takie same długości boków”. Czy Igor ma rację? Podaj przynajmniej dwa różne prostokąty o obwodzie 20 cm (o bokach wyrażonych w pełnych centymetrach).'
hint: Jeśli cały obwód wynosi 20 cm, to ile wynosi suma dwóch sąsiednich boków (połowa obwodu)? Na ile sposobów możesz rozłożyć tę liczbę na sumę dwóch liczb naturalnych?
steps:
  - label: 'Krok 1 – Połowa obwodu prostokąta'
    text: 'Suma dwóch sąsiednich boków (długości i szerokości) jest równa połowie obwodu.'
    eq: '20\text{ cm} : 2 = 10\text{ cm}'
    op: 'Rozkładamy $10\text{ cm}$ na sumy dwóch liczb naturalnych'
    why: 'Każda para liczb dająca w sumie $10$ tworzy boki innego prostokąta o obwodzie $20\text{ cm}$.'
  - label: 'Krok 2 – Wszystkie możliwe pary boków'
    eq: '\begin{aligned} 9\text{ cm} + 1\text{ cm} &= 10\text{ cm} \\ 8\text{ cm} + 2\text{ cm} &= 10\text{ cm} \\ 7\text{ cm} + 3\text{ cm} &= 10\text{ cm} \\ 6\text{ cm} + 4\text{ cm} &= 10\text{ cm} \\ 5\text{ cm} + 5\text{ cm} &= 10\text{ cm} \end{aligned}'
    note: 'Powstaje aż pięć różnych prostokątów (w tym kwadrat $5\text{ cm} \times 5\text{ cm}$).'
result: 'Igor **nie ma racji**! O obwodzie $20\text{ cm}$ możemy zbudować np. prostokąty **$8\text{ cm} \times 2\text{ cm}$**, **$7\text{ cm} \times 3\text{ cm}$**, **$6\text{ cm} \times 4\text{ cm}$**, **$9\text{ cm} \times 1\text{ cm}$** oraz kwadrat **$5\text{ cm} \times 5\text{ cm}$**.'
```

```reveal
title: Zadanie z rozumowaniem 2 – kwadrat i największe koło w środku
prompt: Pola narysowała kwadrat o obwodzie 24 cm, a w jego wnętrzu największe koło, jakie tylko się zmieści (dotykające wszystkich czterech boków kwadratu). Oblicz długość boku kwadratu, długość średnicy i promienia tego koła. Pod jakim kątem przecinają się przekątne tego kwadratu?
hint: Najpierw znajdź bok kwadratu z obwodu. Zastanów się, jak bok kwadratu ma się do średnicy koła w środku!
steps:
  - label: 'Krok 1 – Długość boku kwadratu'
    text: 'Kwadrat ma $4$ równe boki, więc dzielimy obwód przez $4$.'
    eq: '24\text{ cm} : 4 = 6\text{ cm}'
    op: 'Wyznaczamy średnicę koła wpisanego w kwadrat'
    why: 'Największe koło w kwadracie dotyka przeciwległych boków, więc jego średnica ma dokładnie taką samą długość jak bok kwadratu.'
  - label: 'Krok 2 – Średnica koła ($d$)'
    eq: 'd = 6\text{ cm}'
    op: 'Dzielimy średnicę przez $2$, aby wyznaczyć promień'
    why: 'Średnica jest dwa razy dłuższa od promienia ($d = 2 \cdot r$), więc promień to jej połowa.'
  - label: 'Krok 3 – Promień koła ($r$)'
    eq: '6\text{ cm} : 2 = 3\text{ cm}'
    note: 'Przekątne kwadratu przecinają się dokładnie w środku tego koła pod **kątem prostym**.'
result: 'Bok kwadratu ma **$6\text{ cm}$**, średnica koła wynosi **$6\text{ cm}$**, jego promień to **$3\text{ cm}$**, a przekątne kwadratu przecinają się pod **kątem prostym**.'
```

## Podsumowanie

- Znasz podstawowe figury: punkt, prostą, półprostą, odcinek, proste prostopadłe ($\perp$) i równoległe ($\parallel$) oraz rodzaje kątów.
- Wiesz, czym są wielokąty i ich przekątne oraz dlaczego każdy kwadrat należy do rodziny prostokątów.
- Umiesz obliczać obwody wielokątów (zawsze po zamianie na tę samą jednostkę!) i wyznaczać brakujące boki.
- Odróżniasz okrąg od koła oraz wiesz, że rozstaw cyrkla to promień, a najdłuższa cięciwa to średnica ($d = 2 \cdot r$).
