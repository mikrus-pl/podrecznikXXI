---
title: 'Prostopadłościan i sześcian: ściany, krawędzie, wierzchołki'
requirements: ["kl4-6.4.18", "kl4-6.4.19"]
minutes: 45
status: szkic
goals:
  - wskażesz i policzysz ściany, krawędzie oraz wierzchołki prostopadłościanu i sześcianu,
  - rozróżnisz podstawy i ściany boczne prostopadłościanu,
  - zauważysz 3 pary jednakowych ścian i 3 czwórki równych krawędzi,
  - obliczysz łączną długość wszystkich krawędzi prostopadłościanu i sześcianu.
keywords: [prostopadłościan, sześcian, ściana, podstawa, ściana boczna, krawędź, wierzchołek, krawędzie prostopadłe]
---

## Pudełko na prezent dla babci

Lena i Filip zapakowali książkę dla babci w sztywne pudełko o kształcie prostopadłościanu. Chcą je ozdobić na trzy sposoby: obkleić każdą płaską stronę kolorowym papierem, przykleić złotą tasiemkę wzdłuż wszystkich załamań, a na ostrych rogach nakleić małe gwiazdki.

Zanim wytną papier i potną tasiemkę, muszą dokładnie policzyć, ile części ma ich pudełko. Te trzy elementy mają w matematyce swoje dokładne nazwy: **ściany**, **krawędzie** i **wierzchołki**.

## Ściany, krawędzie i wierzchołki

Weź do ręki dowolne pudełko (na przykład po lekach, herbacie albo butach) albo wyobraź je sobie na biurku. Przejdź przez nie krok po kroku!

```steps
title: Z czego składa się prostopadłościan?
steps:
  - icon: 🟥
    title: '6 ścian – trzy pary jednakowych prostokątów'
    text: 'Płaskie powierzchnie pudełka to **ściany**. Policz je parami naprzeciwko siebie: **dół i góra** (2 ściany), **przód i tył** (2 ściany) oraz **lewa i prawa strona** (2 ściany). Razem: $2 + 2 + 2 = 6$ ścian. Dwie ściany leżące naprzeciwko siebie są zawsze dokładnie jednakowe!'
  - icon: 📏
    title: '12 krawędzi – trzy czwórki równych odcinków'
    text: 'Odcinki, wzdłuż których stykają się dwie sąsiednie ściany, to **krawędzie**. Policz je warstwami: **4 krawędzie na dole**, **4 krawędzie na górze** i **4 pionowe słupki** łączące dół z górą. Razem: $4 + 4 + 4 = 12$ krawędzi.'
  - icon: ⭐
    title: '8 wierzchołków – ostre rogi'
    text: 'Punkty, w których spotykają się krawędzie, to **wierzchołki**. Na dole są **4 rogi** i na górze są **4 rogi**, czyli razem $4 + 4 = 8$ wierzchołków. W każdym wierzchołku zbiegają się dokładnie **3 krawędzie** i **3 ściany**.'
  - icon: 📐
    title: Podstawy i ściany boczne
    text: 'Gdy pudełko stoi na stole, dwie równoległe ściany na dole i na górze nazywamy **podstawami** (podstawa dolna i górna), a cztery pozostałe ściany otaczające pudełko dokoła to **ściany boczne**.'
done: Wszystko jasne!
```

```callout
kind: definicja
title: Prostopadłościan
text: '**Prostopadłościan** to bryła, która ma **6 ścian** w kształcie prostokątów, **12 krawędzi** i **8 wierzchołków**. Ściany leżące naprzeciwko siebie (przeciwległe) są jednakowymi prostokątami. Każde dwie sąsiednie krawędzie tworzą kąt prosty ($90^\circ$) – stąd właśnie pochodzi nazwa **prosto-padłościan**!'
```

Zwróć uwagę na **podstawy i ściany boczne** w prostopadłościanie. Ponieważ wszystkie sześć ścian prostopadłościanu jest prostokątami, pudełko możesz postawić na dowolnej ścianie. Ta ściana (i ściana dokładnie naprzeciwko niej) staje się wtedy **podstawą**, a cztery pozostałe stają się **ścianami bocznymi**. W ostrosłupie sprawa jest inna: podstawa jest tylko jedna, a ściany boczne są trójkątami zbiegającymi się w jednym wierzchołku na górze.

## Trzy wymiary i długość wszystkich krawędzi

Przyjrzyj się jednemu wierzchołkowi pudełka, na przykład prawemu dolnemu rogowi z przodu. Wychodzą z niego trzy krawędzie ustawione względem siebie pod kątem prostym – dokładnie tak, jak podłoga i dwie ściany spotykają się w rogu Twojego pokoju!

Te trzy krawędzie podają **wymiary prostopadłościanu**:
- **długość** (na przykład $8\text{ cm}$),
- **szerokość** (na przykład $5\text{ cm}$),
- **wysokość** (na przykład $3\text{ cm}$).

Teraz zobacz, jak sprytnie działają krawędzie w pudełku: każda z tych trzech długości powtarza się **dokładnie 4 razy**! Cztery krawędzie biegną w lewo–prawo (długość), cztery w przód–tył (szerokość) i cztery w górę–dół (wysokość).

```steps
title: 'Ile tasiemki potrzeba na krawędzie pudełka 8 cm × 5 cm × 3 cm?'
steps:
  - icon: 1️⃣
    text: 'Najpierw sprawdź, ile jest krawędzi każdego rodzaju: **4 krawędzie** o długości $8\text{ cm}$, **4 krawędzie** o długości $5\text{ cm}$ i **4 krawędzie** o długości $3\text{ cm}$.'
  - icon: 2️⃣
    text: 'Policz każdą czwórkę osobno: $4 \cdot 8 = 32\text{ cm}$, $4 \cdot 5 = 20\text{ cm}$, $4 \cdot 3 = 12\text{ cm}$.'
  - icon: 3️⃣
    text: 'Dodaj wyniki: $32 + 20 + 12 = 64\text{ cm}$.'
  - title: Sprytny skrót
    text: 'Możesz najpierw dodać trzy różne krawędzie wychodzące z jednego wierzchołka ($8 + 5 + 3 = 16\text{ cm}$), a potem pomnożyć przez 4: $4 \cdot 16 = 64\text{ cm}$. Ten sam wynik, mniej mnożenia!'
done: Sprytny sposób!
```

```callout
kind: zapamietaj
title: 'Liczby w prostopadłościanie: 6 – 12 – 8'
text: 'Każdy prostopadłościan ma **6 ścian** (3 pary jednakowych prostokątów), **12 krawędzi** (3 czwórki równych krawędzi) i **8 wierzchołków**. Łączna długość krawędzi prostopadłościanu o wymiarach $a$, $b$, $c$ to $4 \cdot a + 4 \cdot b + 4 \cdot c$, czyli $4 \cdot (a + b + c)$.'
```

## Sześcian – wyjątkowy prostopadłościan

Co się stanie, gdy wszystkie trzy wymiary pudełka będą dokładnie takie same, na przykład $5\text{ cm} \times 5\text{ cm} \times 5\text{ cm}$?

Wtedy wszystkie **6 ścian** staje się jednakowymi **kwadratami**, a wszystkie **12 krawędzi** ma tę samą długość! Otrzymujemy **sześcian**.

```callout
kind: uwaga
title: Czy sześcian jest prostopadłościanem?
text: '**Tak!** Każdy kwadrat jest prostokątem o równych bokach, więc każdy **sześcian jest prostopadłościanem** o wszystkich krawędziach jednakowej długości. W drugą stronę to nie działa: pudełko po butach jest prostopadłościanem, ale nie jest sześcianem.'
```

Porównajmy obie bryły w tabeli:

| Cecha bryły | Prostopadłościan | Sześcian |
|---|---|---|
| Liczba ścian | 6 | 6 |
| Kształt ścian | prostokąty (3 pary jednakowych) | 6 jednakowych kwadratów |
| Liczba krawędzi | 12 (3 czwórki równych) | 12 (wszystkie równej długości) |
| Liczba wierzchołków | 8 | 8 |
| Suma długości krawędzi | $4 \cdot a + 4 \cdot b + 4 \cdot c$ | $12 \cdot a$ |

## Twoja kolej

```match
title: Połącz opis z właściwą liczbą dla prostopadłościanu
pairs:
  - { left: 'liczba wszystkich ścian', right: '6' }
  - { left: 'liczba wszystkich krawędzi', right: '12' }
  - { left: 'liczba wszystkich wierzchołków', right: '8' }
  - { left: 'liczba ścian bocznych', right: '4' }
  - { left: 'liczba krawędzi zbiegających się w jednym wierzchołku', right: '3' }
  - { left: 'liczba podstaw', right: '2' }
```

```reveal
title: Zadanie 1 – szkielet ze słomek i plasteliny
prompt: 'Filip buduje szkielet prostopadłościanu o wymiarach $10\text{ cm} \times 6\text{ cm} \times 4\text{ cm}$ ze słomek połączonych kulkami z plasteliny. Ile kulek plasteliny musi ulepić? Ile słomek i jakiej długości potrzebuje? Jaka będzie łączna długość wszystkich użytych słomek?'
hint: 'Kulki plasteliny to wierzchołki, a słomki to krawędzie. Pamiętaj, że każda z trzech długości występuje 4 razy.'
answer: 'Potrzeba **8 kulek plasteliny** (tyle jest wierzchołków) oraz **12 słomek**: 4 słomki po $10\text{ cm}$, 4 słomki po $6\text{ cm}$ i 4 słomki po $4\text{ cm}$. Łączna długość słomek: $4 \cdot (10 + 6 + 4) = 4 \cdot 20 = 80\text{ cm}$ (można też policzyć osobno: $40 + 24 + 16 = 80\text{ cm}$).'
```

```reveal
title: Zadanie 2 – drut na sześcian
prompt: 'Lena ma kawałek drutu o długości $84\text{ cm}$ i chce z niego zbudować szkielet sześcianu, wykorzystując cały drut. Jaką długość będzie miała jedna krawędź tego sześcianu?'
hint: 'Sześcian ma 12 jednakowych krawędzi. Jakie działanie podzieli cały drut na 12 równych części?'
answer: 'Dzielimy łączną długość drutu przez liczbę krawędzi sześcianu: $84 : 12 = 7\text{ cm}$. Sprawdzenie: $12 \cdot 7 = 84\text{ cm}$. Jedna krawędź sześcianu będzie miała **$7\text{ cm}$**.'
```

```reveal
title: Zadanie 3 – prostopadłościan z kwadratowymi podstawami
prompt: 'Pudełko na krem ma wymiary $5\text{ cm} \times 5\text{ cm} \times 8\text{ cm}$. Czy to pudełko jest sześcianem? Ile jego ścian jest kwadratami, a ile prostokątami, które nie są kwadratami? Oblicz sumę długości wszystkich jego krawędzi.'
hint: 'Sprawdź wymiary trzech par ścian: $5 \times 5$, $5 \times 8$ oraz $5 \times 8$.'
answer: 'To **nie jest sześcian**, bo krawędź $8\text{ cm}$ jest dłuższa od pozostałych. Kwadratami są dokładnie **2 ściany** (podstawy $5\text{ cm} \times 5\text{ cm}$), a pozostałe **4 ściany boczne** to prostokąty o wymiarach $5\text{ cm} \times 8\text{ cm}$. Suma długości krawędzi: $4 \cdot (5 + 5 + 8) = 4 \cdot 18 = 72\text{ cm}$.'
```

## Sprawdź się

```quiz
title: Pięć pytań o prostopadłościan i sześcian
questions:
  - question: Ile krawędzi, ścian i wierzchołków ma prostopadłościan (w tej kolejności)?
    options:
      - text: '12 krawędzi, 6 ścian, 8 wierzchołków'
        correct: true
      - text: '6 krawędzi, 12 ścian, 8 wierzchołków'
        feedback: 'Odwrotnie! Ścian jest 6 (jak na kostce do gry), a krawędzi 12.'
      - text: '8 krawędzi, 6 ścian, 12 wierzchołków'
        feedback: 'Wierzchołków jest 8 (4 na dole i 4 na górze), a krawędzi 12.'
      - text: '12 krawędzi, 8 ścian, 6 wierzchołków'
        feedback: 'Sprawdź raz jeszcze: kostka ma 6 ścian, a 4 rogi na dole i 4 na górze dają 8 wierzchołków.'
  - question: 'Ile wynosi łączna długość wszystkich krawędzi prostopadłościanu o wymiarach $7\text{ cm} \times 4\text{ cm} \times 2\text{ cm}$?'
    options:
      - text: '52 cm'
        correct: true
      - text: '13 cm'
        feedback: 'To suma tylko trzech różnych krawędzi ($7 + 4 + 2$). Każda występuje 4 razy!'
      - text: '26 cm'
        feedback: 'Pomnożono sumę trzech krawędzi przez 2, a każdej długości mamy po 4 krawędzie.'
      - text: '56 cm'
        feedback: 'Uwaga: $7 \cdot 4 \cdot 2 = 56$, ale tu krawędzie dodajemy, nie mnożymy ich ze sobą.'
    explanation: 'Każda z trzech długości pojawia się 4 razy: $4 \cdot (7 + 4 + 2) = 4 \cdot 13 = 52\text{ cm}$.'
  - question: 'Krawędź sześcianu ma długość $6\text{ cm}$. Ile wynosi suma długości wszystkich jego krawędzi?'
    options:
      - text: '72 cm'
        correct: true
      - text: '36 cm'
        feedback: '6 · 6 = 36 to liczba ścian pomnożona przez długość krawędzi, a sześcian ma 12 krawędzi.'
      - text: '48 cm'
        feedback: '8 · 6 = 48 to liczba wierzchołków razy 6, a krawędzi jest 12.'
      - text: '24 cm'
        feedback: '24 cm to obwód tylko jednej kwadratowej ściany.'
    explanation: 'Sześcian ma 12 równych krawędzi: $12 \cdot 6 = 72\text{ cm}$.'
  - question: Które zdanie jest PRAWDZIWE?
    options:
      - text: 'Każdy sześcian jest prostopadłościanem.'
        correct: true
      - text: 'Każdy prostopadłościan jest sześcianem.'
        feedback: 'Nie każdy – pudełko po butach jest prostopadłościanem, ale jego ściany nie są kwadratami.'
      - text: 'W prostopadłościanie wszystkie 6 ścian musi mieć różne wymiary.'
        feedback: 'Przeciwnie – ściany naprzeciwko siebie są zawsze jednakowe, więc mamy 3 pary równych ścian.'
      - text: 'W jednym wierzchołku prostopadłościanu spotykają się 4 krawędzie.'
        feedback: 'Z każdego rogu pudełka wychodzą dokładnie 3 krawędzie: długość, szerokość i wysokość.'
  - question: 'Zaznacz WSZYSTKIE poprawne stwierdzenia o ścianach prostopadłościanu o wymiarach $9\text{ cm} \times 4\text{ cm} \times 3\text{ cm}$.'
    multiple: true
    options:
      - text: 'Dwie ściany mają wymiary 9 cm × 4 cm.'
        correct: true
      - text: 'Dwie ściany mają wymiary 4 cm × 3 cm.'
        correct: true
      - text: 'Jedna ściana może być kwadratem.'
        feedback: 'Wszystkie trzy wymiary (9, 4, 3) są różne, więc żadna ściana nie ma równych boków.'
      - text: 'Dwie ściany mają wymiary 9 cm × 3 cm.'
        correct: true
    explanation: 'Trzy wymiary tworzą trzy pary jednakowych prostokątów: dwie ściany $9 \times 4$, dwie $9 \times 3$ i dwie $4 \times 3$.'
```

## Podsumowanie

- Prostopadłościan ma **6 ścian** (3 pary jednakowych prostokątów naprzeciwko siebie), **12 krawędzi** (3 czwórki równych krawędzi) i **8 wierzchołków**.
- Dwie równoległe ściany (dół i góra) nazywamy **podstawami**, a cztery pozostałe to **ściany boczne**.
- Suma długości wszystkich krawędzi prostopadłościanu o wymiarach $a$, $b$, $c$ wynosi $4 \cdot a + 4 \cdot b + 4 \cdot c = 4 \cdot (a + b + c)$.
- **Sześcian** to szczególny prostopadłościan, którego wszystkie 6 ścian to jednakowe kwadraty, a 12 krawędzi ma tę samą długość $a$ (suma krawędzi to $12 \cdot a$).
