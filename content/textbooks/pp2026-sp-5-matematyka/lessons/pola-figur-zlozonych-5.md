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
title: Przykład 1 – ile ściany trzeba pomalować?
intro: 'Ściana domku: prostokąt $6\text{ m} \times 3\text{ m}$, nad nim trójkątny szczyt, cała wysokość $5\text{ m}$. W ścianie są drzwi $1\text{ m} \times 2\text{ m}$.'
idea: 'Podziel ścianę poziomą linią na dolny prostokąt ($P_1$) i trójkątny szczyt ($P_2$), dodaj ich pola, a na końcu odejmij drzwi – bo drzwi nie malujemy.'
steps:
  - eq: 'P_1 = 6\text{ m} \cdot 3\text{ m} = 18\text{ m}^2'
    op: 'Wysokość szczytu: od całej wysokości odejmujemy prostokąt'
  - eq: 'h = 5\text{ m} - 3\text{ m} = 2\text{ m}'
    op: 'Pole szczytu – podstawa to szerokość ściany, $6\text{ m}$'
  - eq: 'P_2 = \frac{6\text{ m} \cdot 2\text{ m}}{2} = 6\text{ m}^2'
    op: 'Dodajemy pola obu części'
  - eq: 'P_{\text{całość}} = 18\text{ m}^2 + 6\text{ m}^2 = 24\text{ m}^2'
    op: 'Liczymy pole drzwi'
    why: 'Drzwi nie malujemy farbą do ścian, więc ich pole trzeba odjąć od pola całej ściany.'
  - eq: 'P_{\text{drzwi}} = 1\text{ m} \cdot 2\text{ m} = 2\text{ m}^2'
    op: 'Odejmujemy drzwi od całej ściany'
  - eq: 'P = 24\text{ m}^2 - 2\text{ m}^2 = 22\text{ m}^2'
final: 'P = 22\text{ m}^2'
result: 'Trzeba pomalować **$22\text{ m}^2$** ściany – bez żadnego nowego wzoru!'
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
title: Przykład 2 – pole ukośnego trójkąta metodą ramki
idea: 'Zamknij trójkąt w prostokątnej ramce $6\text{ cm} \times 4\text{ cm}$ i odejmij od niej trzy puste trójkąty prostokątne z narożników – ich boki leżą wzdłuż kratek, więc odczytasz je bez linijki.'
steps:
  - eq: 'P_{\text{ramki}} = 6 \cdot 4 = 24\text{ cm}^2'
    op: 'Liczymy pola trzech narożnych trójkątów'
  - text: 'Prawy dolny ma boki $6\text{ cm}$ i $1\text{ cm}$, prawy górny $6 - 2 = 4\text{ cm}$ i $4 - 1 = 3\text{ cm}$, a lewy górny $2\text{ cm}$ i $4\text{ cm}$.'
    eq: '\begin{aligned} P_1 &= \frac{6 \cdot 1}{2} = 3\text{ cm}^2 \\ P_2 &= \frac{4 \cdot 3}{2} = 6\text{ cm}^2 \\ P_3 &= \frac{2 \cdot 4}{2} = 4\text{ cm}^2 \end{aligned}'
    op: 'Dodajemy pola narożników'
  - eq: 'P_{\text{narożników}} = 3 + 6 + 4 = 13\text{ cm}^2'
    op: 'Odejmujemy narożniki od ramki'
    why: 'To, co zostanie w środku ramki, to dokładnie szukany ukośny trójkąt.'
  - eq: 'P = 24 - 13 = 11\text{ cm}^2'
final: 'P = 11\text{ cm}^2'
result: 'Metoda ramki pokona każdy ukośny wielokąt na kratkach!'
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
idea: 'Podziel strzałkę na prostokątny trzon ($P_1$) i trójkątny grot ($P_2$), policz pole każdej części i dodaj.'
steps:
  - eq: 'P_1 = 2 \cdot 0{,}6 = 1{,}2\text{ m}^2'
    op: 'Pole grotu ze wzoru $\frac{a \cdot h}{2}$'
  - eq: 'P_2 = \frac{1{,}4 \cdot 1}{2} = 0{,}7\text{ m}^2'
    op: 'Dodajemy pola obu części'
    why: 'Trzon i grot tylko się stykają, nie nakładają się – więc suma ich pól to pole całej strzałki.'
  - eq: 'P = 1{,}2 + 0{,}7 = 1{,}9\text{ m}^2'
final: 'P = 1{,}9\text{ m}^2'
```

```reveal
title: Zadanie 2 – działka ogrodowa i zamiana na ary
prompt: |
  Plan działki ma kształt pięciokąta, który można podzielić na prostokąt i przylegający do niego trapez prostokątny:
  - Dolna część to prostokąt o szerokości $30\text{ m}$ i wysokości $20\text{ m}$.
  - Bezpośrednio nad jego prawą krawędzią ciągnie się trapez prostokątny o dolnej podstawie równej szerokości prostokąta ($30\text{ m}$), górnej podstawie $18\text{ m}$ oraz wysokości $15\text{ m}$.

  Oblicz pole całej działki w metrach kwadratowych i zamień wynik na ary.
hint: 'Policz osobno pole prostokąta oraz pole trapezu, dodaj oba wyniki, a na koniec podziel przez $100$, aby zamienić $\text{m}^2$ na ary.'
idea: 'Dodaj pole prostokąta ($P_1$) i pole trapezu ($P_2$), a wynik w $\text{m}^2$ podziel przez $100$ – bo $1\text{ a} = 100\text{ m}^2$.'
steps:
  - eq: 'P_1 = 30 \cdot 20 = 600\text{ m}^2'
    op: 'Pole trapezu ze wzoru $\frac{(a + b) \cdot h}{2}$'
  - eq: 'P_2 = \frac{(30 + 18) \cdot 15}{2}'
    op: 'Dodajemy w nawiasie i dzielimy $48$ przez $2$'
    why: 'Gdy najpierw podzielimy $48 : 2 = 24$, zostaje prostsze mnożenie, bez ułamka.'
  - eq: 'P_2 = 24 \cdot 15 = 360\text{ m}^2'
    op: 'Dodajemy pole prostokąta i pole trapezu'
  - eq: 'P = 600 + 360 = 960\text{ m}^2'
    op: 'Zamieniamy na ary – dzielimy przez $100$'
  - eq: '960 : 100 = 9{,}6\text{ a}'
final: 'P = 960\text{ m}^2 = 9{,}6\text{ a}'
```

```reveal
title: Zadanie 3 – flaga z rombem w środku (dopełnianie!)
prompt: |
  Emilia szyje prostokątną flagę klasową o wymiarach $80\text{ cm}$ na $50\text{ cm}$. Na środku flagi przyszywa żółty romb, którego wierzchołki dotykają dokładnie środków wszystkich czterech boków prostokąta.

  a) Jakie pole ma żółty romb?
  b) Jakie pole ma niebieskie tło wokół rombu?
hint: Zastanów się, jak długie są przekątne tego rombu! Łączą one środki przeciwległych boków prostokąta.
parts:
  - label: 'a) Jakie pole ma żółty romb?'
    idea: 'Przekątne rombu łączą środki przeciwległych boków flagi, więc są równe bokom prostokąta: $e = 80\text{ cm}$ i $f = 50\text{ cm}$. Pole rombu to połowa iloczynu przekątnych.'
    steps:
      - eq: 'P_{\text{rombu}} = \frac{80 \cdot 50}{2}'
        op: 'Dzielimy $80$ przez $2$ i mnożymy'
        why: 'Gdy najpierw podzielimy jedną przekątną na pół, mnożenie łatwo policzyć w pamięci.'
      - eq: 'P_{\text{rombu}} = 40 \cdot 50 = 2000\text{ cm}^2'
    final: 'P_{\text{rombu}} = 2000\text{ cm}^2'
  - label: 'b) Jakie pole ma niebieskie tło?'
    idea: 'Tło to cała flaga bez rombu: od pola prostokąta odejmij pole rombu.'
    steps:
      - eq: 'P_{\text{flagi}} = 80 \cdot 50 = 4000\text{ cm}^2'
        op: 'Odejmujemy pole rombu'
      - eq: 'P_{\text{tła}} = 4000 - 2000 = 2000\text{ cm}^2'
    final: 'P_{\text{tła}} = 2000\text{ cm}^2'
result: 'Piękne odkrycie: romb wpisany w środki boków dowolnego prostokąta zajmuje zawsze **dokładnie połowę** jego pola!'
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
