---
title: 'Powtórka i sprawdzian: pola wielokątów'
kind: powtorka
requirements: ["kl4-6.2.4", "kl4-6.2.6", "kl4-6.4.13", "kl4-6.4.14"]
minutes: 45
status: szkic
goals:
  - utrwalisz wszystkie wzory na pola wielokątów wraz z ich obrazowym uzasadnieniem,
  - sprawdzisz umiejętność rysowania i dobierania wysokości oraz przeliczania jednostek pola (w tym arów i hektarów),
  - rozwiążesz próbny sprawdzian z zadaniami zamkniętymi i otwartymi, obejmujący figury złożone i zadania odwrotne.
keywords: [powtórka, sprawdzian, pole równoległoboku, pole rombu, pole trójkąta, pole trapezu, ary i hektary, figury złożone]
---

## Mapa rozdziału

Zanim przystąpisz do próbnego sprawdzianu, rzuć okiem na całą drogę, którą udało się przejść w tym rozdziale. Zobacz, jak wszystko łączy się w jedną spójną całość!

```steps
title: Sześć kroków do mistrzostwa w polach wielokątów
steps:
  - icon: ∟
    text: '**Wysokości w figurach**: wysokość ($h$) zawsze tworzy **kąt prosty ($90^\circ$)** z podstawą lub jej przedłużeniem. W trójkącie rozwartokątnym dwie wysokości spadają na zewnątrz, a w trójkącie prostokątnym i trapezie prostokątnym prostopadłe boki same są wysokościami.'
  - icon: ▱
    text: '**Równoległobok**: po odcięciu trójkąta wzdłuż wysokości i przesunięciu na drugą stronę powstaje prostokąt o bokach $a$ i $h$, stąd $P = a \cdot h$. Nigdy nie mnóż boku przez ukośny bok!'
  - icon: 🪁
    text: '**Romb**: działa jak każdy równoległobok ($P = a \cdot h$), ale ma też drugi wzór z prostopadłych przekątnych ($P = \frac{e \cdot f}{2}$), bo zajmuje połowę opisanego prostokąta.'
  - icon: 🔺
    text: '**Trójkąt**: dwa identyczne trójkąty składają się w równoległobok, więc jeden trójkąt ma $P = \frac{a \cdot h}{2}$ (a w trójkącie prostokątnym $P = \frac{a \cdot b}{2}$).'
  - icon: ⏢
    text: '**Trapez**: dwa identyczne trapezy składają się w równoległobok o podstawie $(a + b)$ i wysokości $h$, stąd $P = \frac{(a + b) \cdot h}{2}$.'
  - icon: 🌾
    text: '**Jednostki pola i figury złożone**: każdy krok na drabince $\text{km}^2 \to \text{ha} \to \text{a} \to \text{m}^2 \to \text{dm}^2 \to \text{cm}^2 \to \text{mm}^2$ to czynnik **$100$** (a $1\text{ m}^2 = 10\,000\text{ cm}^2$, $1\text{ ha} = 10\,000\text{ m}^2$). Figury złożone rozwiązujemy przez **dzielenie** lub **dopełnianie**.'
done: Mapa gotowa – odśwież jeszcze wzory i ruszaj na sprawdzian!
```

Każdy wzór na pole z tego rozdziału da się zobaczyć: wystarczy przesunąć albo obrócić kawałek figury. Przypomnij sobie te ruchy na figurach z rozgrzewki.

```scene
model: matematyka/laboratorium-pol
title: 'Przypomnij sobie w obrazie: skąd się biorą wzory na pola'
caption: Przejdź przewodnik, a potem przesuwaj suwak, żeby zobaczyć ruch kawałków jeszcze raz. Podstawa jest niebieska, wysokość fioletowa.
height: 460
params: { figura: rownoleglobok, a: 9, h: 6, s: 3, kratka: 1, jedn: cm }
controls:
  - { id: ruch, label: Przesuń / obróć kawałek, type: slider, min: 0, max: 100, step: 1, value: 0, unit: "%" }
steps:
  - title: Równoległobok
    text: 'Bok $9$ cm i wysokość $6$ cm. Odcinamy trójkąt wzdłuż wysokości…'
    state: { figura: rownoleglobok, a: 9, h: 6, s: 3, kratka: 1, jedn: cm, ruch: 0 }
  - title: …i powstaje prostokąt
    text: '…i przekładamy go na drugą stronę. Prostokąt $9 \times 6$: $P = a \cdot h = 54\text{ cm}^2$.'
    state: { figura: rownoleglobok, a: 9, h: 6, s: 3, kratka: 1, jedn: cm, ruch: 100 }
  - title: Trójkąt to połowa
    text: 'Dwa takie same trójkąty (podstawa $11$ cm, wysokość $8$ cm) składają się w równoległobok. Jeden trójkąt: $11 \cdot 8 : 2 = 44\text{ cm}^2$.'
    state: { figura: trojkat, a: 11, h: 8, c: 3, kratka: 1, jedn: cm, ruch: 100 }
  - title: Trapez też jest połową
    text: 'Dwa trapezy (podstawy $9$ cm i $5$ cm, wysokość $6$ cm) dają równoległobok o podstawie $9 + 5 = 14$ cm. Trapez: $14 \cdot 6 : 2 = 42\text{ cm}^2$.'
    state: { figura: trapez, a: 9, b: 5, h: 6, d: 2, kratka: 1, jedn: cm, ruch: 100 }
  - title: 'Romb – i niespodzianka'
    text: 'Romb o przekątnych $12$ cm i $7$ cm zajmuje połowę ramki $12 \times 7$: $P = 84 : 2 = 42\text{ cm}^2$ – tyle samo co trapez, choć to zupełnie inna figura.'
    state: { figura: romb, e: 12, f: 7, kratka: 1, jedn: cm, ruch: 100 }
parts:
  - id: podstawa
    name: Podstawa
    text: 'Bok, na który opuszczamy wysokość (niebieski).'
  - id: wysokosc
    name: Wysokość
    text: 'Odcinek prostopadły do podstawy (fioletowy). Nie myl jej z ukośnym bokiem!'
  - id: kawalek
    name: Odcięty kawałek
    text: 'Trójkąt odcięty wzdłuż wysokości i przełożony na drugą stronę – pole się nie zmienia.'
  - id: wzor
    name: Wzór
    text: 'Rachunek pola dla figury na rysunku.'
```

## Rodzina wzorów – nic nie trzeba wkuwać na ślepo

| figura | wzór na pole | obrazowy sens (dlaczego to działa?) |
|---|---|---|
| prostokąt | $P = a \cdot b$ | $b$ równych rzędów po $a$ kwadratów jednostkowych |
| kwadrat | $P = a \cdot a$ lub $P = \frac{d \cdot d}{2}$ | prostokąt o równych bokach albo romb o równych przekątnych |
| równoległobok | $P = a \cdot h$ | odcinamy trójkąt z jednej strony i przekładamy na drugą – powstaje prostokąt |
| romb | $P = a \cdot h$ lub $P = \frac{e \cdot f}{2}$ | równoległobok o równych bokach; połowa prostokąta $e \times f$ |
| trójkąt | $P = \frac{a \cdot h}{2}$ | dokładnie połowa równoległoboku złożonego z dwóch takich trójkątów |
| trapez | $P = \frac{(a + b) \cdot h}{2}$ | dokładnie połowa równoległoboku o podstawie $(a + b)$ i wysokości $h$ |

```flashcards
title: Fiszki przed sprawdzianem – sprawdź swoją pamięć
cards:
  - front: 'Pole równoległoboku'
    back: '$P = a \cdot h$ (bok razy wysokość prostopadła do tego boku – nigdy razy bok ukośny!).'
  - front: 'Dwa wzory na pole rombu'
    back: '$P = a \cdot h$ (z boku i wysokości) oraz $P = \frac{e \cdot f}{2}$ (połowa iloczynu przekątnych).'
  - front: 'Pole trójkąta (i trójkąta prostokątnego)'
    back: '$P = \frac{a \cdot h}{2}$. Dla trójkąta prostokątnego o przyprostokątnych $a$ i $b$: $P = \frac{a \cdot b}{2}$.'
  - front: 'Pole trapezu'
    back: '$P = \frac{(a + b) \cdot h}{2}$, gdzie $a$ i $b$ to dwa równoległe boki (podstawy), a $h$ to wysokość.'
  - front: 'Ile $\text{cm}^2$ mieści się w $1\text{ m}^2$?'
    back: '$1\text{ m}^2 = 100\text{ cm} \cdot 100\text{ cm} = 10\,000\text{ cm}^2$.'
  - front: 'Ile to $1\text{ a}$ oraz $1\text{ ha}$ w $\text{m}^2$?'
    back: '$1\text{ a} = 100\text{ m}^2$ (kwadrat $10\text{ m} \times 10\text{ m}$); $1\text{ ha} = 100\text{ a} = 10\,000\text{ m}^2$ (kwadrat $100\text{ m} \times 100\text{ m}$).'
  - front: 'Jak szukać brakującego wymiaru w trójkącie, rombie (z przekątnych) lub trapezie?'
    back: 'Najpierw **pomnóż znane pole przez $2$**, a dopiero potem podziel przez znany wymiar (albo sumę podstaw)!'
```

```match
title: Rozgrzewka – połącz opis figury lub zapis z właściwym polem
pairs:
  - { left: 'równoległobok: bok 9 cm, wysokość 6 cm', right: '54 cm²' }
  - { left: 'romb o przekątnych 12 cm i 7 cm', right: '42 cm²' }
  - { left: 'trójkąt: podstawa 11 cm, wysokość 8 cm', right: '44 cm²' }
  - { left: 'trapez: podstawy 9 cm i 5 cm, wysokość 6 cm', right: '42 cm² (tyle co romb!)' }
  - { left: '$0{,}45\text{ ha}$ w metrach kwadratowych', right: '$4500\text{ m}^2$' }
```

## Próbny sprawdzian – jak z niego korzystać?

Przygotuj kartkę w kratkę i ołówek. Rozwiąż najpierw wszystkie 8 pytań z testu zamkniętego, a potem zapisz na kartce pełne rozwiązania 3 zadań otwartych – dopiero na koniec odsłoń modelowe rozwiązania i sprawdź krok po kroku! Jeśli któreś zadanie sprawi trudność, wróć na chwilę do odpowiedniej lekcji z listy pod sprawdzianem.

### Część I – zadania zamknięte

```quiz
title: Próbny sprawdzian – osiem pytań przekrojowych
questions:
  - question: 'W którym z poniższych trójkątów dokładnie dwie wysokości leżą poza wnętrzem figury (na przedłużeniach boków)?'
    options:
      - text: 'w trójkącie rozwartokątnym'
        correct: true
      - text: 'w trójkącie ostrokątnym'
        feedback: 'W trójkącie ostrokątnym wszystkie trzy wysokości leżą wewnątrz.'
      - text: 'w trójkącie prostokątnym'
        feedback: 'W trójkącie prostokątnym dwie wysokości to po prostu przyprostokątne (leżą na brzegach figury).'
      - text: 'w trójkącie równobocznym'
  - question: 'Równoległobok ma boki długości $12\text{ cm}$ i $8\text{ cm}$. Wysokość opuszczona na dłuższy bok ma $5\text{ cm}$. Ile wynosi jego pole?'
    options:
      - text: '$60\text{ cm}^2$'
        correct: true
      - text: '$96\text{ cm}^2$'
        feedback: '$12 \cdot 8$ to iloczyn dwóch boków – w równoległoboku mnożymy bok przez wysokość opuszczoną na ten bok!'
      - text: '$40\text{ cm}^2$'
        feedback: 'Wysokość $5\text{ cm}$ spada na **dłuższy** bok ($12\text{ cm}$), a nie na bok $8\text{ cm}$.'
      - text: '$30\text{ cm}^2$'
        feedback: 'W polu równoległoboku NIE dzielimy przez $2$!'
    explanation: 'Używamy pary: podstawa $12\text{ cm}$ i wysokość $5\text{ cm}$. Pole: $P = 12 \cdot 5 = 60\text{ cm}^2$.'
  - question: 'Romb ma przekątne długości $16\text{ cm}$ i $9\text{ cm}$. Jakie jest jego pole?'
    options:
      - text: '$72\text{ cm}^2$'
        correct: true
      - text: '$144\text{ cm}^2$'
        feedback: 'Pamiętaj o dzieleniu przez $2$! Romb zajmuje połowę prostokąta o bokach $16\text{ cm}$ i $9\text{ cm}$.'
      - text: '$25\text{ cm}^2$'
      - text: '$50\text{ cm}^2$'
    explanation: |
      Podstawiamy przekątne do wzoru na pole rombu:

      $$
      P = \frac{16 \cdot 9}{2}
      $$

      Skracamy $16$ przez $2$ i mnożymy:

      $$
      P = 8 \cdot 9 = 72\text{ cm}^2
      $$
  - question: 'Trójkąt prostokątny ma boki długości $9\text{ cm}$, $12\text{ cm}$ i $15\text{ cm}$. Ile wynosi jego pole?'
    options:
      - text: '$54\text{ cm}^2$'
        correct: true
      - text: '$108\text{ cm}^2$'
        feedback: 'Nie zapomnij podzielić iloczynu przyprostokątnych przez $2$!'
      - text: '$67{,}5\text{ cm}^2$'
        feedback: 'Kąt prosty leży między dwoma krótszymi bokami ($9\text{ cm}$ i $12\text{ cm}$), a nie przy najdłuższym boku $15\text{ cm}$.'
      - text: '$90\text{ cm}^2$'
    explanation: |
      Mnożymy przyprostokątne i dzielimy przez $2$:

      $$
      P = \frac{9 \cdot 12}{2}
      $$

      Skracamy $12$ przez $2$:

      $$
      P = 9 \cdot 6 = 54\text{ cm}^2
      $$
  - question: 'Pole trójkąta wynosi $36\text{ cm}^2$, a jego wysokość to $6\text{ cm}$. Jaką długość ma podstawa, na którą opuszczono tę wysokość?'
    options:
      - text: '$12\text{ cm}$'
        correct: true
      - text: '$6\text{ cm}$'
        feedback: 'Sprawdź: gdyby podstawa miała $6\text{ cm}$, pole wynosiłoby $\frac{6 \cdot 6}{2} = 18\text{ cm}^2$. Najpierw pomnóż pole przez $2$!'
      - text: '$18\text{ cm}$'
      - text: '$9\text{ cm}$'
    explanation: |
      Podwajamy pole, aby przejść do całego równoległoboku:

      $$
      2 \cdot 36\text{ cm}^2 = 72\text{ cm}^2
      $$

      Dzielimy przez wysokość:

      $$
      a = 72 : 6 = 12\text{ cm}
      $$
  - question: 'Trapez ma podstawy długości $1{,}5\text{ dm}$ i $9\text{ cm}$ oraz wysokość $8\text{ cm}$. Ile wynosi jego pole w centymetrach kwadratowych?'
    options:
      - text: '$96\text{ cm}^2$'
        correct: true
      - text: '$42\text{ cm}^2$'
        feedback: 'Uwaga na jednostki! Najpierw zamień $1{,}5\text{ dm} = 15\text{ cm}$, zanim dodasz podstawy!'
      - text: '$192\text{ cm}^2$'
        feedback: 'Nie zapomnij podzielić przez $2$ we wzorze na pole trapezu!'
      - text: '$120\text{ cm}^2$'
    explanation: |
      Najpierw zamieniamy decymetry na centymetry:

      $$
      1{,}5\text{ dm} = 15\text{ cm}
      $$

      Podstawiamy wymiary w centymetrach do wzoru na pole trapezu:

      $$
      P = \frac{(15 + 9) \cdot 8}{2}
      $$

      Dodajemy podstawy ($24$) i skracamy $8$ przez $2$:

      $$
      P = 24 \cdot 4 = 96\text{ cm}^2
      $$
  - question: 'Zaznacz WSZYSTKIE zapisy równe dokładnie $2\text{ ha}$.'
    multiple: true
    options:
      - text: '$200\text{ a}$'
        correct: true
      - text: '$20\,000\text{ m}^2$'
        correct: true
      - text: '$0{,}02\text{ km}^2$'
        correct: true
      - text: '$2000\text{ m}^2$'
        feedback: '$1\text{ ha} = 10\,000\text{ m}^2$, więc $2\text{ ha} = 20\,000\text{ m}^2$, a nie $2000\text{ m}^2$!'
      - text: '$20\text{ a}$'
        feedback: '$1\text{ ha} = 100\text{ a}$, więc $2\text{ ha} = 200\text{ a}$.'
    explanation: |
      Przeliczamy $2\text{ ha}$ na każdą z trzech jednostek na drabince pól:

      $$
      2\text{ ha} = 2 \cdot 100\text{ a} = 200\text{ a}
      $$

      $$
      2\text{ ha} = 2 \cdot 10\,000\text{ m}^2 = 20\,000\text{ m}^2
      $$

      $$
      2\text{ ha} = 2 : 100\text{ km}^2 = 0{,}02\text{ km}^2
      $$
  - question: 'Z kwadratowego arkusza o boku $10\text{ cm}$ odcięto cztery jednakowe trójkąty prostokątne w narożnikach – każdy o przyprostokątnych $2\text{ cm}$ i $2\text{ cm}$. Jakie pole ma pozostały ośmiokąt?'
    options:
      - text: '$92\text{ cm}^2$'
        correct: true
      - text: '$84\text{ cm}^2$'
        feedback: 'Jeden odcięty trójkąt ma pole $\frac{2 \cdot 2}{2} = 2\text{ cm}^2$, a nie $4\text{ cm}^2$!'
      - text: '$98\text{ cm}^2$'
        feedback: 'Odcięto **cztery** narożniki, a nie jeden!'
      - text: '$96\text{ cm}^2$'
    explanation: |
      Obliczamy pole całego kwadratowego arkusza:

      $$
      P_{\text{kwadratu}} = 10\text{ cm} \cdot 10\text{ cm} = 100\text{ cm}^2
      $$

      Pole jednego odciętego trójkąta oraz wszystkich czterech razem:

      $$
      P_1 = \frac{2\text{ cm} \cdot 2\text{ cm}}{2} = 2\text{ cm}^2
      $$

      $$
      4 \cdot 2\text{ cm}^2 = 8\text{ cm}^2
      $$

      Odejmujemy odcięte narożniki od całego kwadratu:

      $$
      100\text{ cm}^2 - 8\text{ cm}^2 = 92\text{ cm}^2
      $$
```

### Część II – zadania otwarte

```reveal
title: Zadanie otwarte 1 – działka pod nowy trawnik
prompt: |
  Działka ma kształt trapezu prostokątnego o równoległych podstawach długości $45\text{ m}$ i $35\text{ m}$ oraz prostopadłym ramieniu długości $20\text{ m}$. Na tej działce stoi prostokątna altana o wymiarach $5\text{ m}$ na $4\text{ m}$, a resztę działki właściciele chcą obsiać trawą.

  a) Oblicz pole całej działki i wyraź je w **arach**.
  b) Jaką powierzchnię (w $\text{m}^2$) zajmie trawnik (bez altany)?
  c) Jedno opakowanie nasion wystarcza na $40\text{ m}^2$ trawnika. Ile co najmniej opakowań trzeba kupić?
hint: 'W trapezie prostokątnym prostopadłe ramię ($20\text{ m}$) jest wysokością. Pamiętaj, aby od pola całej działki odjąć pole altany przed podzieleniem przez $40$!'
steps:
  - label: 'Podpunkt a) – Podstawienie wymiarów działki do wzoru na pole trapezu'
    text: 'W trapezie prostokątnym prostopadłe ramię ($20\text{ m}$) jest wysokością $h$.'
    eq: 'P_{\text{działki}} = \frac{(45 + 35) \cdot 20}{2}'
    op: 'Dodajemy podstawy ($80$) i skracamy $20$ przez $2$'
    why: 'Suma podstaw wynosi $45 + 35 = 80$, a podzielenie $20 : 2 = 10$ daje błyskawiczne mnożenie przez $10$.'
  - label: 'Podpunkt a) – Pole działki w metrach kwadratowych'
    eq: 'P_{\text{działki}} = 80 \cdot 10 = 800\text{ m}^2'
    op: 'Zamieniamy metry kwadratowe na ary ($1\text{ a} = 100\text{ m}^2$)'
    why: 'Dzielimy pole przez $100$, aby wyrazić powierzchnię działki w arach.'
  - label: 'Podpunkt a) – Pole działki w arach'
    eq: '800\text{ m}^2 = 8\text{ a}'
    op: 'Obliczamy pole prostokątnej altany ($5\text{ m} \times 4\text{ m}$)'
    why: 'Pod altaną nie będzie trawy, więc jej pole musimy odjąć od powierzchni całej działki.'
  - label: 'Podpunkt b) – Pole altany'
    eq: 'P_{\text{altany}} = 5\text{ m} \cdot 4\text{ m} = 20\text{ m}^2'
    op: 'Odejmujemy pole altany od pola działki'
    why: 'Różnica daje dokładną powierzchnię trawnika do obsiania.'
  - label: 'Podpunkt b) – Pole trawnika'
    eq: 'P_{\text{trawnika}} = 800\text{ m}^2 - 20\text{ m}^2 = 780\text{ m}^2'
    op: 'Dzielimy pole trawnika przez $40\text{ m}^2$ (wydajność jednego opakowania)'
    why: 'Sprawdzamy, ile opakowań nasion potrzeba na $780\text{ m}^2$.'
  - label: 'Podpunkt c) – Liczba opakowań nasion'
    eq: '780 : 40 = 19{,}5'
    note: 'W sklepie nie kupimy pół opakowania, a nasion musi wystarczyć na całą działkę, więc zaokrąglamy w górę do **$20$ opakowań**!'
result: 'a) Pole działki wynosi **$8\text{ a}$** ($800\text{ m}^2$). b) Trawnik zajmie **$780\text{ m}^2$**. c) Trzeba kupić co najmniej **$20$ opakowań** nasion. (*Sprawdź siebie:* czy pamiętasz o zaokrągleniu z $19{,}5$ w górę do $20$?)'
```

```reveal
title: Zadanie otwarte 2 – tajemnica rombu z dwoma wzorami
prompt: |
  Romb ma obwód równy $40\text{ cm}$, a jego przekątne mają długości $16\text{ cm}$ i $12\text{ cm}$.

  a) Oblicz długość jednego boku tego rombu.
  b) Oblicz pole rombu za pomocą przekątnych.
  c) Oblicz wysokość tego rombu.
hint: 'Romb ma cztery równe boki (podziel obwód przez $4$). Mając już pole z przekątnych i długość boku $a$, użyj drugiego wzoru $P = a \cdot h$!'
steps:
  - label: 'Podpunkt a) – Długość boku rombu'
    text: 'Wszystkie cztery boki rombu są jednakowe, więc dzielimy obwód przez $4$.'
    eq: 'a = 40\text{ cm} : 4 = 10\text{ cm}'
    op: 'Podstawiamy przekątne do wzoru $P = \frac{e \cdot f}{2}$ (podpunkt b)'
    why: 'Długości obu przekątnych są podane w treści zadania.'
  - label: 'Podpunkt b) – Wzór na pole rombu z przekątnych'
    eq: 'P = \frac{16\text{ cm} \cdot 12\text{ cm}}{2}'
    op: 'Skracamy $16$ przez $2$ i mnożymy'
    why: 'Dzielenie parzystej liczby $16$ przez $2$ daje prostsze mnożenie $8 \cdot 12$.'
  - label: 'Podpunkt b) – Pole rombu'
    eq: 'P = 8 \cdot 12 = 96\text{ cm}^2'
    op: 'Zapisujemy to samo pole drugim wzorem ($P = a \cdot h$)'
    why: 'Znamy już pole ($96\text{ cm}^2$) i bok ($a = 10\text{ cm}$), więc możemy wyznaczyć wysokość $h$.'
  - label: 'Podpunkt c) – Równanie z wysokością'
    eq: '10\text{ cm} \cdot h = 96\text{ cm}^2'
    op: 'Dzielimy pole przez długość boku ($10\text{ cm}$)'
    why: 'Dzielenie przez $10$ przesuwa przecinek o jedno miejsce w lewo.'
  - label: 'Podpunkt c) – Wysokość rombu'
    eq: 'h = 96 : 10 = 9{,}6\text{ cm}'
    note: 'Test sensowności: wysokość $9{,}6\text{ cm}$ jest nieco krótsza od boku $10\text{ cm}$ – zgadza się, bo wysokość rombu nigdy nie może być dłuższa od jego boku!'
result: 'a) Bok rombu ma **$10\text{ cm}$**. b) Pole rombu wynosi **$96\text{ cm}^2$**. c) Wysokość rombu to **$9{,}6\text{ cm}$**.'
```

```reveal
title: Zadanie otwarte 3 – rozumowanie i porównywanie pól
prompt: |
  Dwa pola leżą obok siebie wzdłuż tej samej prostoliniowej drogi i mają identyczną wysokość (szerokość pasa między drogą a rzeką) równą $50\text{ m}$.
  - Pierwsze pole ma kształt **równoległoboku** o podstawie $80\text{ m}$.
  - Drugie pole ma kształt **trapezu** o podstawach $110\text{ m}$ i $50\text{ m}$.

  Które z tych dwóch pól ma większą powierzchnię? Odpowiedź uzasadnij obliczeniami (lub sprytnym porównaniem wzorów!).
hint: 'Policz oba pola w metrach kwadratowych albo porównaj podstawę równoległoboku ($80\text{ m}$) ze średnią arytmetyczną podstaw trapezu ($\frac{110 + 50}{2}$)!'
steps:
  - label: 'Krok 1 – Pole pierwszego pola (równoległobok)'
    text: 'Mnożymy podstawę ($80\text{ m}$) przez wspólną wysokość ($50\text{ m}$).'
    eq: 'P_1 = 80\text{ m} \cdot 50\text{ m} = 4000\text{ m}^2'
    note: 'W arach to $40\text{ a}$.'
    op: 'Podstawiamy wymiary drugiego pola (trapezu) do wzoru'
    why: 'Trapez ma podstawy $110\text{ m}$ i $50\text{ m}$ oraz tę samą wysokość $50\text{ m}$.'
  - label: 'Krok 2 – Wzór na pole trapezu'
    eq: 'P_2 = \frac{(110 + 50) \cdot 50}{2}'
    op: 'Dodajemy długości obu podstaw w nawiasie'
    why: 'Suma podstaw wynosi $110 + 50 = 160\text{ m}$.'
  - label: 'Krok 3 – Suma podstaw w liczniku'
    eq: 'P_2 = \frac{160 \cdot 50}{2}'
    op: 'Skracamy $160$ przez $2$'
    why: 'Dzielenie $160 : 2 = 80$ daje średnią z podstaw trapezu – dokładnie tyle samo co podstawa równoległoboku!'
  - label: 'Krok 4 – Pole drugiego pola (trapez)'
    eq: 'P_2 = 80 \cdot 50 = 4000\text{ m}^2'
    note: 'To również dokładnie $40\text{ a}$.'
result: 'Oba pola mają **dokładnie taką samą powierzchnię** (**$4000\text{ m}^2$**, czyli $40\text{ a}$)! Średnia arytmetyczna podstaw trapezu ($\frac{110 + 50}{2} = 80\text{ m}$) jest równa podstawie równoległoboku przy wspólnej wysokości $50\text{ m}$.'
```

## Co warto powtórzyć przed sprawdzianem?

Sprawdź swoje wyniki z obu części próbnego sprawdzianu i skorzystaj ze ściągawki:

- Jeśli mylą Ci się wysokości (zwłaszcza w trójkącie rozwartokątnym albo na boku ukośnym równoległoboku) – wróć do lekcji **Wysokości w trójkącie, równoległoboku i trapezie**.
- Jeśli zdarza się zapomnieć o dzieleniu przez $2$ (lub o pomnożeniu przez $2$ w zadaniu odwrotnym!) – powtórz **Pole trójkąta**, **Pole trapezu** oraz drugi wzór z lekcji **Pole równoległoboku i pole rombu**.
- Jeśli gubisz zera między $\text{m}^2$, $\text{cm}^2$, $\text{a}$ i $\text{ha}$ – narysuj sobie jeszcze raz drabinkę co $100$ z lekcji **Jednostki pola: od mm² do arów, hektarów i km²**.
- Jeśli trudność sprawiły brakujące odcinki w wielokątach – poćwicz jeszcze raz zadania z lekcji **Pola figur złożonych: dzielenie i dopełnianie**.

## Podsumowanie

- Każdy wzór na pole w tym rozdziale wyprowadza się prosto z **pola prostokąta** ($a \cdot b$): równoległobok to przełożony prostokąt ($a \cdot h$), a romb z przekątnych, trójkąt i trapez to **dokładnie połowy** odpowiednich prostokątów lub równoległoboków.
- Zawsze sprawdzaj trzy żelazne zasady przed podaniem odpowiedzi: czy wysokość jest **prostopadła** do wybranej podstawy, czy wszystkie wymiary mają **tę samą jednostkę** i czy wynik końcowy ma właściwą **jednostkę pola**.
- Drabinka $\text{km}^2 \to \text{ha} \to \text{a} \to \text{m}^2 \to \text{dm}^2 \to \text{cm}^2 \to \text{mm}^2$ porządkuje wszystkie jednostki pola jednym prostym skokiem **razy $100$ / dziel przez $100$**.
- Każdą figurę złożoną pokonasz **dzieleniem** na prostsze wielokąty albo **dopełnianiem** do większego prostokąta i odejmowaniem brakujących części.
