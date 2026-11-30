---
title: 'Pola figur złożonych: dzielenie i dopełnianie'
requirements: ["kl4-6.4.14", "kl4-6.6.1.b"]
minutes: 45
status: szkic
goals:
  - obliczysz pole figury złożonej przez podział na znane wielokąty (prostokąty, trójkąty, równoległoboki, trapezy) i dodanie ich pól,
  - zastosujesz metodę dopełniania do większej figury (i odejmowania pustych kawałków lub wycięć),
  - wyznaczysz brakujące wymiary na planie działki lub pokoju i sprawdzisz wynik drugim podziałem.
keywords: [figury złożone, podział figury, dopełnianie figury, pole wielokąta, pole na siatce kratkowej]
---

## Malowanie domku narzędziowego

Antek i Emilia pomagają tacie pomalować przednią ścianę drewnianego domku na narzędzia. Ściana ma kształt pięciokąta (jak klasyczny rysunek domku): na dole jest prostokąt o szerokości $6\text{ m}$ i wysokości $3\text{ m}$, a nad nim wznosi się trójkątny szczyt. Od ziemi aż do samego czubka dachu domek mierzy $5\text{ m}$. Dodatkowo w dolnej części ściany znajdują się drzwi o szerokości $1\text{ m}$ i wysokości $2\text{ m}$, których nie będziemy malować farbą do ścian.

Na taki kształt nie ma osobnego wzoru w żadnym podręczniku! Ale wcale nie jest potrzebny. Znasz już pola prostokąta, kwadratu, równoległoboku, rombu, trójkąta i trapezu. Wystarczą **dwie proste strategie**, żeby rozbroić niemal każdą figurę!

- **Strategia 1 – DZIELENIE:** potnij figurę na znane wielokąty i **dodaj** ich pola.
- **Strategia 2 – DOPEŁNIANIE (lub ODEJMOWANIE WYCIĘĆ):** zamknij figurę w większym prostokącie (albo potraktuj ją jako całość z wyciętą dziurą) i **odejmij** niepotrzebne kawałki.

## Strategia 1 i wycięcia w akcji: ściana domku Antka i Emilii

Zobacz, jak obie strategie pięknie współpracują w jednym zadaniu!

```scene
model: matematyka/figury-zlozone
title: Ściana domku na trzy sposoby
caption: 'Wybierz sposób, rozsuń kawałki suwakiem i porównaj rachunek pod rysunkiem. Jedna kratka to 1 m.'
height: 460
params: { figura: domek }
controls:
  - id: metoda
    label: Sposób
    type: choice
    options: [{ value: poziomo, label: cięcie poziome }, { value: pionowo, label: cięcie pionowe }, { value: dopelnienie, label: dopełnienie }]
  - { id: rozsun, label: Rozsuń kawałki, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
  - { id: drzwi, label: Odejmij drzwi, type: toggle, value: true }
steps:
  - title: Cięcie poziome
    text: 'Tniemy ścianę tam, gdzie zaczyna się dach: **prostokąt** $6 \times 3$ i **trójkąt** o podstawie $6$ i wysokości $5 - 3 = 2$.'
    state: { metoda: poziomo, rozsun: 0, drzwi: false }
  - title: Dwa kawałki osobno
    text: 'Rozsuwamy kawałki: $18\text{ m}^2 + 6\text{ m}^2 = 24\text{ m}^2$.'
    state: { metoda: poziomo, rozsun: 100, drzwi: false }
  - title: Drzwi odejmujemy
    text: 'Drzwi $1 \times 2$ to wycięcie: $24 - 2 = 22\text{ m}^2$.'
    focus: drzwi
    state: { metoda: poziomo, rozsun: 0, drzwi: true }
  - title: Inne cięcie – pionowe
    text: 'Tniemy przez czubek dachu. Powstają dwa **trapezy prostokątne** o podstawach $5$ i $3$ i wysokości $3$: po $12\text{ m}^2$.'
    state: { metoda: pionowo, rozsun: 100, drzwi: true }
  - title: Dopełnienie
    text: 'Albo odwrotnie: dopełniamy ścianę do prostokąta $6 \times 5$ i **odejmujemy** dwa puste narożniki po $3\text{ m}^2$.'
    state: { metoda: dopelnienie, rozsun: 100, drzwi: true }
  - title: Ten sam wynik
    text: 'Każdym sposobem wychodzi $22\text{ m}^2$. Drugi sposób to najlepsze sprawdzenie!'
    focus: rachunek
    state: { metoda: dopelnienie, rozsun: 0, drzwi: true }
parts:
  - id: kawalki
    name: Kawałki, które dodajemy
    text: 'Znane figury (prostokąt, trójkąt, trapez), na które dzielimy ścianę. Ich pola dodajemy.'
  - id: linia-podzialu
    name: Linia cięcia
    text: 'Tędy tniemy figurę. Ta sama ściana pocięta inaczej daje te same metry kwadratowe.'
  - id: ramka
    name: Ramka 6 × 5
    text: 'Prostokąt, do którego dopełniamy ścianę w trzecim sposobie.'
  - id: narozniki
    name: Puste narożniki
    text: 'Trójkąty poza dachem, w rogach ramki. Ich pola odejmujemy.'
  - id: drzwi
    name: Drzwi
    text: 'Wycięcie $1\text{ m} \times 2\text{ m}$ – odejmujemy $2\text{ m}^2$.'
  - id: wymiary
    name: Wymiary
    text: 'Szerokość $6\text{ m}$, cała wysokość $5\text{ m}$, ściana do dachu $3\text{ m}$.'
  - id: rachunek
    name: Rachunek
    text: 'Rachunek dla wybranego sposobu. Wynik zawsze ten sam.'
```

```derivation
title: Przykład 1 – Ile metrów kwadratowych ściany trzeba pomalować?
intro: 'Dzielimy ścianę poziomą linią na dolny prostokąt i górny trójkątny szczyt, a na końcu odejmujemy drzwi.'
steps:
  - label: 'Krok 1 – Wyznaczamy brakujący wymiar (wysokość dachu)'
    text: 'Cały domek ma $5\text{ m}$ wysokości, a dolny prostokąt ma $3\text{ m}$.'
    eq: 'h = 5\text{ m} - 3\text{ m} = 2\text{ m}'
    op: 'Obliczamy pole dolnego prostokąta (na razie razem z drzwiami)'
    why: 'Znamy szerokość ($6\text{ m}$) i wysokość ($3\text{ m}$) dolnej części ściany.'
  - label: 'Krok 2 – Pole dolnego prostokąta'
    eq: 'P_1 = 6\text{ m} \cdot 3\text{ m} = 18\text{ m}^2'
    op: 'Obliczamy pole trójkątnego szczytu dachu'
    why: 'Podstawa trójkąta to szerokość ściany ($6\text{ m}$), a wysokość wynosi $2\text{ m}$.'
  - label: 'Krok 3 – Pole trójkątnego szczytu'
    eq: 'P_2 = \frac{6\text{ m} \cdot 2\text{ m}}{2} = 6\text{ m}^2'
    op: 'Dodajemy pola obu części całej ściany'
    why: 'Otrzymujemy całkowitą powierzchnię przedniej ściany razem z drzwiami.'
  - label: 'Krok 4 – Pole całej ściany (z drzwiami)'
    eq: 'P_{\text{całość}} = 18\text{ m}^2 + 6\text{ m}^2 = 24\text{ m}^2'
    op: 'Liczymy pole drzwi ($1\text{ m} \times 2\text{ m}$) i odejmujemy je'
    why: 'Drzwi nie będziemy malować farbą do ścian, więc traktujemy je jako wycięcie.'
  - label: 'Krok 5 – Pole drzwi i powierzchnia do pomalowania'
    eq: '\begin{aligned} P_{\text{drzwi}} &= 1\text{ m} \cdot 2\text{ m} = 2\text{ m}^2 \\ P &= 24\text{ m}^2 - 2\text{ m}^2 = 22\text{ m}^2 \end{aligned}'
result: 'Powierzchnia ściany do pomalowania wynosi dokładnie **$22\text{ m}^2$** – bez żadnego nowego wzoru!'
```

## Strategia 2: dopełnianie do prostokąta – genialny trik na ukośne figury!

Wyobraź sobie, że Emilia narysowała na kartce w kratkę (gdzie bok jednej kratki to $1\text{ cm}$) **ukośny trójkąt**, którego **żaden bok** nie leży ani poziomo, ani pionowo! Nie da się łatwo zmierzyć kratkami ani jego podstawy, ani wysokości!

Jak wtedy policzyć pole **co do milimetra**, bez linijki i bez przybliżeń? Zastosuj metodę **ramki (dopełniania do prostokąta)**!

Prześledźmy dokładny przykład. Narysuj prostokątną ramkę o szerokości $6\text{ cm}$ i wysokości $4\text{ cm}$ tak, aby dotykała wszystkich trzech wierzchołków naszego ukośnego trójkąta:
- pierwszy wierzchołek leży dokładnie w lewym dolnym rogu ramki,
- drugi wierzchołek leży na prawym boku ramki, $1\text{ cm}$ powyżej dolnego rogu,
- trzeci wierzchołek leży na górnym boku ramki, $2\text{ cm}$ w prawo od lewego górnego rogu.

```scene
model: matematyka/figury-zlozone
title: Ukośny trójkąt w ramce
caption: 'Odsłaniaj narożniki suwakiem i wysuń je z ramki. Jedna kratka to 1 cm.'
height: 440
params: { figura: ramka }
controls:
  - { id: krok, label: Odsłonięte narożniki, type: slider, min: 0, max: 3, step: 1, value: 0 }
  - { id: rozsun, label: Wysuń narożniki, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Trójkąt i ramka
    text: 'Żaden bok trójkąta nie biegnie wzdłuż kratek. Zamykamy go w ramce $6 \times 4$ o polu $24\text{ cm}^2$.'
    state: { krok: 0, rozsun: 0 }
  - title: Narożnik 1
    text: 'Prawy dolny narożnik: trójkąt prostokątny $6 \times 1$, pole $3\text{ cm}^2$.'
    state: { krok: 1, rozsun: 0 }
  - title: Narożnik 2
    text: 'Prawy górny narożnik: przyprostokątne $4$ i $3$, pole $6\text{ cm}^2$.'
    state: { krok: 2, rozsun: 0 }
  - title: Narożnik 3
    text: 'Lewy górny narożnik: przyprostokątne $2$ i $4$, pole $4\text{ cm}^2$.'
    state: { krok: 3, rozsun: 0 }
  - title: Wysuwamy narożniki
    text: 'Gdy narożniki wyjadą z ramki, zostaje sam trójkąt: $24 - 13 = 11\text{ cm}^2$.'
    state: { krok: 3, rozsun: 100 }
parts:
  - id: ramka
    name: Ramka 6 × 4
    text: 'Prostokąt dotykający wszystkich trzech wierzchołków trójkąta. Pole $24\text{ cm}^2$.'
  - id: trojkat
    name: Ukośny trójkąt
    text: 'Figura, której pole liczymy. Wychodzi $11\text{ cm}^2$.'
  - id: narozniki
    name: Narożne trójkąty
    text: 'Trójkąty prostokątne o bokach wzdłuż kratek: $3 + 6 + 4 = 13\text{ cm}^2$. Odejmujemy je od ramki.'
  - id: rachunek
    name: Rachunek
    text: 'Ramka minus narożniki.'
```

```derivation
title: Przykład 2 – Pole ukośnego trójkąta metodą ramki
intro: 'Zamykamy ukośny trójkąt w prostokątnej ramce $6\text{ cm} \times 4\text{ cm}$, a potem odejmujemy trzy puste trójkąty prostokątne z narożników.'
steps:
  - label: 'Krok 1 – Pole całej prostokątnej ramki ($6\text{ cm} \times 4\text{ cm}$)'
    eq: 'P_{\text{ramki}} = 6 \cdot 4 = 24\text{ cm}^2'
    op: 'Obliczamy pole trzech pustych trójkątów prostokątnych w narożnikach'
    why: 'Ich przyprostokątne leżą dokładnie wzdłuż linii kratek, więc ich długości odczytamy bez linijki!'
  - label: 'Krok 2 – Trzy narożne trójkąty prostokątne'
    text: 'Prawy dolny ma boki $6\text{ cm}$ i $1\text{ cm}$, prawy górny $6 - 2 = 4\text{ cm}$ i $4 - 1 = 3\text{ cm}$, a lewy górny $2\text{ cm}$ i $4\text{ cm}$.'
    eq: '\begin{aligned} P_1 &= \frac{6 \cdot 1}{2} = 3\text{ cm}^2 \\ P_2 &= \frac{4 \cdot 3}{2} = 6\text{ cm}^2 \\ P_3 &= \frac{2 \cdot 4}{2} = 4\text{ cm}^2 \end{aligned}'
    op: 'Dodajemy pola wszystkich trzech narożników'
    why: 'Poznamy łączne pole tej części ramki, która leży poza naszym trójkątem.'
  - label: 'Krok 3 – Łączne pole pustych narożników'
    eq: 'P_{\text{narożników}} = 3 + 6 + 4 = 13\text{ cm}^2'
    op: 'Odejmujemy puste narożniki od całej ramki'
    why: 'To, co zostanie w środku ramki, to dokładnie szukany ukośny trójkąt.'
  - label: 'Krok 4 – Pole ukośnego trójkąta'
    eq: 'P = 24 - 13 = 11\text{ cm}^2'
result: 'Pole ukośnego trójkąta wynosi dokładnie **$11\text{ cm}^2$** – metoda ramki pokona każdy ukośny wielokąt!'
```

```callout
kind: wskazowka
title: 'Jak wybrać: dzielenie czy dopełnianie?'
text: |
  - Wybierz **dzielenie**, gdy figura w naturalny sposób rozpada się na $2$–$3$ proste kawałki (np. prostokąt + trójkąt, prostokąt + trapez, dwa prostokąty).
  - Wybierz **dopełnianie**, gdy figura wygląda jak prostokąt (lub duży wielokąt) z odciętym narożnikiem, wyciętym oknem w środku albo gdy ma ukośne boki na siatce kratkowej!
  - Najlepszy bonus: wiele figur można policzyć **na oba sposoby**. Jeśli wyjdzie ten sam wynik, masz stuprocentowe sprawdzenie!
```

```callout
kind: uwaga
title: Najczęstsze pułapki w figurach złożonych
text: |
  1. **Zanim zaczniesz liczyć, dopisz na rysunku wszystkie brakujące odcinki** (odejmując lub dodając znane fragmenty boków równoległych).
  2. **Sprawdź, czy kawałki przy dzieleniu nie nakładają się na siebie** (wtedy policzysz fragment dwa razy!).
  3. **Zawsze uzgodnij jednostki** – wszystkie odcinki muszą być w tej samej jednostce przed mnożeniem!
```

## Dobierz najlepszą strategię

```match
title: Połącz figurę złożoną z najwygodniejszą strategią obliczenia jej pola
pairs:
  - { left: 'ściana domku z trójkątnym szczytem', right: 'podział na prostokąt i trójkąt (dodawanie)' }
  - { left: 'kwadratowa ramka na zdjęcie z wyciętym środkiem', right: 'duży kwadrat minus wycięty środek (odejmowanie)' }
  - { left: 'ukośny trójkąt na siatce kratkowej', right: 'ramka prostokątna minus trzy trójkąty w narożnikach' }
  - { left: 'znak strzałki na boisku', right: 'podział na prostokąt (trzon) i trójkąt (grot)' }
  - { left: 'trawnik prostokątny ze ściętym jednym narożnikiem', right: 'cały prostokąt minus odcięty trójkąt prostokątny' }
```

## Poćwicz rozwiązywanie krok po kroku

```reveal
title: Zadanie 1 – strzałka kierunkowa na boisku
prompt: |
  Antek maluje białą strzałkę kierunkową na asfaltowym placu. Strzałka składa się z prostokątnego trzonu o długości $2\text{ m}$ i szerokości $0{,}6\text{ m}$ oraz doklejonego na jego końcu trójkątnego grotu. Podstawa trójkąta ma szerokość $1{,}4\text{ m}$, a jego wysokość (od końca trzonu do czubka strzałki) wynosi $1\text{ m}$. Jakie jest łączne pole strzałki?
hint: Podziel strzałkę dokładnie w miejscu styku trzonu z grotem. Dostaniesz prostokąt i trójkąt!
steps:
  - label: 'Krok 1 – Pole prostokątnego trzonu'
    eq: 'P_1 = 2 \cdot 0{,}6 = 1{,}2\text{ m}^2'
    op: 'Obliczamy pole trójkątnego grotu'
    why: 'Znamy podstawę trójkąta ($1{,}4\text{ m}$) i wysokość ($1\text{ m}$), więc korzystamy ze wzoru $\frac{a \cdot h}{2}$.'
  - label: 'Krok 2 – Pole trójkątnego grotu'
    eq: 'P_2 = \frac{1{,}4 \cdot 1}{2} = 0{,}7\text{ m}^2'
    op: 'Dodajemy pola obu części strzałki'
    why: 'Trzon i grot tylko się ze sobą stykają (nie nakładają się), więc suma ich pól to pole całej strzałki.'
  - label: 'Krok 3 – Łączne pole strzałki'
    eq: 'P = 1{,}2 + 0{,}7 = 1{,}9\text{ m}^2'
result: 'Łączne pole strzałki wynosi **$1{,}9\text{ m}^2$**.'
```

```reveal
title: Zadanie 2 – działka ogrodowa i zamiana na ary
prompt: |
  Plan działki ma kształt pięciokąta, który można podzielić na prostokąt i przylegający do niego trapez prostokątny:
  - Dolna część to prostokąt o szerokości $30\text{ m}$ i wysokości $20\text{ m}$.
  - Bezpośrednio nad jego prawą krawędzią ciągnie się trapez prostokątny o dolnej podstawie równej szerokości prostokąta ($30\text{ m}$), górnej podstawie $18\text{ m}$ oraz wysokości $15\text{ m}$.

  Oblicz pole całej działki w metrach kwadratowych i zamień wynik na ary.
hint: 'Policz osobno pole prostokąta oraz pole trapezu, dodaj oba wyniki, a na koniec podziel przez $100$, aby zamienić $\text{m}^2$ na ary.'
steps:
  - label: 'Krok 1 – Pole dolnego prostokąta'
    eq: 'P_1 = 30 \cdot 20 = 600\text{ m}^2'
    op: 'Obliczamy pole górnego trapezu ze wzoru $\frac{(a + b) \cdot h}{2}$'
    why: 'Podstawy trapezu mają długości $30\text{ m}$ i $18\text{ m}$, a jego wysokość wynosi $15\text{ m}$.'
  - label: 'Krok 2 – Podstawienie do wzoru na pole trapezu'
    eq: 'P_2 = \frac{(30 + 18) \cdot 15}{2}'
    op: 'Dodajemy w nawiasie ($30 + 18 = 48$) i skracamy $48$ z $2$'
    why: 'Po podzieleniu $48 : 2 = 24$ zostaje nam prostsze mnożenie bez ułamka.'
  - label: 'Krok 3 – Obliczamy pole trapezu'
    eq: 'P_2 = 24 \cdot 15 = 360\text{ m}^2'
    op: 'Dodajemy pole prostokąta i pole trapezu'
    why: 'Oba wielokąty razem tworzą całą działkę.'
  - label: 'Krok 4 – Pole całej działki w $\text{m}^2$'
    eq: 'P = 600 + 360 = 960\text{ m}^2'
    op: 'Zamieniamy metry kwadratowe na ary (dzielimy przez $100$)'
    why: 'Jeden ar to $100\text{ m}^2$, więc przesuwamy przecinek o $2$ miejsca w lewo.'
  - label: 'Krok 5 – Zamiana na ary'
    eq: '960 : 100 = 9{,}6\text{ a}'
result: 'Pole całej działki wynosi **$960\text{ m}^2$**, czyli **$9{,}6\text{ a}$**.'
```

```reveal
title: Zadanie 3 – flaga z rombem w środku (dopełnianie!)
prompt: |
  Emilia szyje prostokątną flagę klasową o wymiarach $80\text{ cm}$ na $50\text{ cm}$. Na środku flagi przyszywa żółty romb, którego wierzchołki dotykają dokładnie środków wszystkich czterech boków prostokąta.

  a) Jakie pole ma żółty romb?
  b) Jakie pole ma niebieskie tło wokół rombu?
hint: Zastanów się, jak długie są przekątne tego rombu! Łączą one środki przeciwległych boków prostokąta.
steps:
  - label: 'Podpunkt a) – Wyznaczamy przekątne rombu i podstawiamy do wzoru'
    text: 'Przekątne rombu łączą środki przeciwległych boków flagi, więc są równe bokom prostokąta: $e = 80\text{ cm}$ i $f = 50\text{ cm}$.'
    eq: 'P_{\text{rombu}} = \frac{80 \cdot 50}{2}'
    op: 'Skracamy $80$ z $2$ ($40$) i mnożymy'
    why: 'Skrócenie najpierw jednej z przekątnych ułatwia mnożenie w pamięci.'
  - eq: 'P_{\text{rombu}} = 40 \cdot 50 = 2000\text{ cm}^2'
  - label: 'Podpunkt b) – Pole całej prostokątnej flagi'
    eq: 'P_{\text{flagi}} = 80 \cdot 50 = 4000\text{ cm}^2'
    op: 'Odejmujemy pole żółtego rombu od pola całej flagi'
    why: 'Niebieskie tło to cała flaga poza przyszytym rombem.'
  - label: 'Podpunkt b) – Pole niebieskiego tła'
    eq: 'P_{\text{tła}} = 4000 - 2000 = 2000\text{ cm}^2'
    note: 'Piękne odkrycie: romb wpisany w środki boków dowolnego prostokąta zajmuje zawsze **dokładnie połowę** jego pola!'
result: 'a) Pole żółtego rombu to **$2000\text{ cm}^2$**. b) Pole niebieskiego tła to również **$2000\text{ cm}^2$**.'
```

## Sprawdź się

```quiz
title: Pola figur złożonych – pięć pytań
questions:
  - question: 'Z prostokąta o wymiarach $12\text{ cm} \times 8\text{ cm}$ odcięto w jednym narożniku trójkąt prostokątny o przyprostokątnych $4\text{ cm}$ i $3\text{ cm}$. Jakie jest pole pozostałego pięciokąta?'
    options:
      - text: '$90\text{ cm}^2$'
        correct: true
      - text: '$84\text{ cm}^2$'
        feedback: 'Odcięto trójkąt, a nie prostokąt! Pole trójkąta to $\frac{4 \cdot 3}{2} = 6\text{ cm}^2$, a nie $12\text{ cm}^2$.'
      - text: '$102\text{ cm}^2$'
        feedback: 'Skoro narożnik odcięto, jego pole odejmujemy, a nie dodajemy.'
      - text: '$96\text{ cm}^2$'
    explanation: |
      Pole całego prostokąta:

      $$
      P_{\text{prostokąta}} = 12 \cdot 8 = 96\text{ cm}^2
      $$

      Pole odciętego trójkąta:

      $$
      P_{\text{trójkąta}} = \frac{4 \cdot 3}{2} = 6\text{ cm}^2
      $$

      Odejmujemy odcięty narożnik:

      $$
      P = 96 - 6 = 90\text{ cm}^2
      $$
  - question: 'Figura składa się z kwadratu o boku $6\text{ cm}$ oraz doklejonego do jednego z jego boków trójkąta o podstawie $6\text{ cm}$ i wysokości $5\text{ cm}$. Ile wynosi pole całej figury?'
    options:
      - text: '$51\text{ cm}^2$'
        correct: true
      - text: '$66\text{ cm}^2$'
        feedback: 'Pamiętaj o dzieleniu przez $2$ w polu trójkąta! Trójkąt ma $\frac{6 \cdot 5}{2} = 15\text{ cm}^2$.'
      - text: '$39\text{ cm}^2$'
      - text: '$41\text{ cm}^2$'
    explanation: |
      Pole kwadratu:

      $$
      P_1 = 6 \cdot 6 = 36\text{ cm}^2
      $$

      Pole trójkąta:

      $$
      P_2 = \frac{6 \cdot 5}{2} = 15\text{ cm}^2
      $$

      Dodajemy oba pola:

      $$
      P = 36 + 15 = 51\text{ cm}^2
      $$
  - question: 'W prostokątnej ścianie o wymiarach $5\text{ m} \times 3\text{ m}$ znajdują się dwa jednakowe kwadratowe okna o boku $1\text{ m}$ każde. Jakie pole ściany pozostaje do wytapetowania?'
    options:
      - text: '$13\text{ m}^2$'
        correct: true
      - text: '$14\text{ m}^2$'
        feedback: 'Okna są **dwa**, więc odejmujemy $2 \cdot 1\text{ m}^2 = 2\text{ m}^2$!'
      - text: '$11\text{ m}^2$'
      - text: '$17\text{ m}^2$'
    explanation: |
      Pole całej ściany:

      $$
      P_{\text{ściany}} = 5 \cdot 3 = 15\text{ m}^2
      $$

      Pole dwóch kwadratowych okien:

      $$
      P_{\text{okien}} = 2 \cdot (1 \cdot 1) = 2\text{ m}^2
      $$

      Powierzchnia do wytapetowania:

      $$
      P = 15 - 2 = 13\text{ m}^2
      $$
  - question: 'Prostokąt $10\text{ cm} \times 6\text{ cm}$ podzielono na dwa identyczne trapezy, łącząc punkt leżący $3\text{ cm}$ od lewego górnego rogu z punktem leżącym $3\text{ cm}$ od prawego dolnego rogu. Jakie pole ma każdy z tych dwóch trapezów?'
    options:
      - text: '$30\text{ cm}^2$'
        correct: true
      - text: '$60\text{ cm}^2$'
        feedback: '$60\text{ cm}^2$ to pole całego prostokąta, a pytamy o pole **jednego** z dwóch identycznych trapezów!'
      - text: '$21\text{ cm}^2$'
      - text: '$18\text{ cm}^2$'
    explanation: |
      Pole całego prostokąta wynosi $10 \cdot 6 = 60\text{ cm}^2$. Skoro podzielono go na dwa identyczne trapezy, każdy ma dokładnie połowę tego pola:

      $$
      P = 60 : 2 = 30\text{ cm}^2
      $$

      Sprawdzenie wzorem na pole trapezu (podstawy $3\text{ cm}$ i $7\text{ cm}$, wysokość $6\text{ cm}$):

      $$
      P = \frac{(3 + 7) \cdot 6}{2} = 30\text{ cm}^2
      $$
  - question: 'Kiedy metoda dopełniania do prostokąta (ramki) jest szczególnie przydatna?'
    options:
      - text: 'Gdy figura ma wycięty środek, odcięte narożniki albo ukośne boki na siatce kratkowej.'
        correct: true
      - text: 'Wyłącznie wtedy, gdy figura ma same kąty proste.'
        feedback: 'Właśnie dla figur z ukośnymi bokami (np. skośny trójkąt na kracie) metoda ramki sprawdza się najlepiej!'
      - text: 'Nigdy – zawsze trzeba dzielić na mniejsze figury.'
      - text: 'Tylko wtedy, gdy boki są podane w hektarach.'
```

## Podsumowanie

- Pole figury złożonej możesz obliczyć na dwa główne sposoby: przez **podział na znane wielokąty** (i dodanie ich pól) albo przez **dopełnienie do większej figury** (i odjęcie pustych narożników lub wycięć).
- Przed rozpoczęciem rachunków zawsze wyznacz **brakujące długości odcinków** i sprowadź wszystkie wymiary do **jednej jednostki**.
- **Metoda ramki** pozwala dokładnie wyznaczyć pole nawet bardzo ukośnych wielokątów na siatce kratkowej – bez mierzenia ukośnych boków!
- Gdy to możliwe, sprawdź swój wynik drugim, innym podziałem tej samej figury.
