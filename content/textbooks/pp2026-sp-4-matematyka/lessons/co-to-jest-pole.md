---
title: 'Co to jest pole? Mierzymy kwadratami'
requirements: ["kl4-6.4.14", "kl4-6.2.4"]
minutes: 45
status: szkic
goals:
  - wyjaśnisz swoimi słowami, czym jest pole figury,
  - porównasz pola figur przez nakładanie oraz przez układanie jednakowych kwadratów jednostkowych,
  - zauważysz, że różne kształty mogą mieć dokładnie takie samo pole.
keywords: [pole figury, powierzchnia, kwadrat jednostkowy, kratki, porównywanie pól]
---

## Która kartka wymaga więcej farby?

Maja i Kacper malują plakaty na szkolny kiermasz. Maja ma prostokątną kartkę, a Kacper ma kwadratową. Zastanawiają się, kto zużyje więcej farby na zamalowanie całej kartki.

Kiedy pytamy, **ile miejsca zajmuje wnętrze figury** (ile farby trzeba na zamalowanie kartki, ile kafelków wejdzie na podłogę, ile trawy pokryje trawnik), pytamy o **pole figury**.

Jak porównać pola dwóch kartek? Jeśli jedną kartkę da się w całości położyć na drugiej i jeszcze zostanie kawałek pod spodem, sprawa jest prosta – większa jest ta spodnia. A co zrobić, gdy kartka Mai jest dłuższa, ale węższa niż kwadrat Kacpra i obie wystają poza siebie?

```scene
model: matematyka/kratki-pola
title: Kartka Mai i kartka Kacpra
caption: Nałóż kartki na siebie, a potem suwakiem układaj na nich jednakowe kwadraty.
height: 440
params: { tryb: kartki }
controls:
  - { id: naloz, label: Nałóż kartki, type: toggle }
  - { id: ile, label: Ułożone kwadraty, type: slider, min: 0, max: 16, value: 0 }
steps:
  - title: Dwie kartki
    text: 'Kartka Mai jest **dłuższa**, ale **węższa**. Kartka Kacpra jest kwadratem. Która ma większe pole?'
    state: { naloz: false, ile: 0 }
  - title: Nakładamy
    text: 'Kładziemy kartkę Mai na kartce Kacpra. Obie **wystają** poza siebie – tak nie rozstrzygniemy, która jest większa.'
    state: { naloz: true, ile: 0 }
  - title: Jednostka pola
    text: 'Bierzemy jeden mały **kwadrat** – to nasza **jednostka pola**. Takimi samymi kwadratami zmierzymy obie kartki.'
    focus: jednostka
    state: { naloz: false, ile: 0 }
  - title: Układamy kwadraty
    text: 'Kładziemy kwadraty na obu kartkach naraz, jeden przy drugim, **bez szpar i bez nakładania**. Patrz na liczniki.'
    state: { naloz: false, ile: 16 }
  - title: Porównujemy liczby
    text: 'Na kartce Mai zmieściło się **12** kwadratów, a na kartce Kacpra **16**. Kartka Kacpra ma większe pole: $16 > 12$.'
    focus: licznik
    state: { naloz: false, ile: 16 }
parts:
  - id: jednostka
    name: Kwadrat jednostkowy
    text: 'Jedna jednakowa płytka, którą mierzymy pole. Obie kartki mierzymy **tym samym** kwadratem.'
  - id: figura-a
    name: Kartka Mai
    text: 'Prostokąt **6** kwadratów długi i **2** szeroki: 2 rzędy po 6, razem **12** kwadratów.'
  - id: figura-b
    name: Kartka Kacpra
    text: 'Kwadrat **4** na **4**: 4 rzędy po 4, razem **16** kwadratów.'
  - id: licznik
    name: Licznik kwadratów
    text: 'Liczba kwadratów, które zmieściły się w kartce, to jej **pole**.'
```

```steps
title: Jak zmierzyć pole, gdy nie da się nałożyć figur?
steps:
  - icon: 🟩
    text: 'Wybieramy jedną **jednakową płytkę**, na przykład mały kwadrat – to będzie nasza **jednostka pola**.'
  - icon: 🧩
    text: 'Układamy te kwadraty na kartce Mai, jeden przy drugim, **bez szpar i bez nakładania**.'
  - icon: 🔢
    text: 'Liczymy kwadraty. Kartka Mai zmieściła **12** jednakowych kwadratów.'
  - icon: 🟨
    text: 'Teraz układamy **dokładnie takie same** kwadraty na kartce Kacpra. Wyszło **16** kwadratów.'
  - title: Wniosek
    text: 'Kartka Kacpra ma większe pole ($16 > 12$), więc na jej zamalowanie potrzeba więcej farby.'
done: Rozumiem!
```

```callout
kind: definicja
title: Pole figury
text: '**Pole figury** to liczba, która mówi, ile **jednakowych kwadratów jednostkowych** mieści się w tej figurze bez przerw i bez nakładania.'
```

## Dlaczego kwadraty, a nie koła?

Możesz zapytać: czy pole można mierzyć monetami albo żetonami w kształcie kół? Spróbuj ułożyć w myślach monety obok siebie na stole. Choćby były przysunięte jak najbliżej, między każdymi czterema monetami zawsze zostaną **puste szpary**!

Kwadraty mają tę świetną cechę, że ich proste boki i kąty proste pasują do siebie idealnie. Dają się ułożyć rzędami i kolumnami jak kafelki w łazience albo jak kratki w zeszycie do matematyki – **szczelnie, bez ani jednej dziury**.

```callout
kind: uwaga
title: Porównuj zawsze tą samą jednostką!
text: 'Jeśli podłogę w pokoju zmierzysz dużymi płytkami (wyszło $20$ płytek), a w kuchni małymi kafelkami (wyszło $40$ kafelków), to wcale nie znaczy, że kuchnia jest większa! Do porównywania pól trzeba używać **identycznych** kwadratów.'
```

## Inny kształt, a takie samo pole

```scene
model: matematyka/kratki-pola
title: Cztery kwadraty, pięć kształtów
caption: Suwakiem kładź kwadraty po kolei w każdej figurze i porównaj liczniki.
height: 420
params: { tryb: czworki }
controls:
  - { id: ile, label: Ułożone kwadraty, type: slider, min: 0, max: 4, value: 0 }
steps:
  - title: Pięć figur
    text: 'Pasek, kwadrat, litera L, litera T i schodek – zupełnie różne kształty.'
    state: { ile: 0 }
  - title: Wypełniamy
    text: 'W każdą figurę kładziemy jednakowe kwadraty, po jednym naraz. Ile się zmieści?'
    state: { ile: 4 }
  - title: Pasek i kwadrat
    text: 'Pasek jest długi i chudy, kwadrat – zwarty. A jednak w obu leżą dokładnie **4** kwadraty.'
    focus: pasek
    state: { ile: 4 }
  - title: To samo pole
    text: 'Każda figura ma **pole 4 kwadratów**. Kształt jest inny, pole – takie samo.'
    state: { ile: 4 }
parts:
  - id: pasek
    name: Pasek 4 na 1
    text: 'Cztery kwadraty w jednym rzędzie (tu ustawiony pionowo).'
  - id: kwadrat
    name: Kwadrat 2 na 2
    text: '2 rzędy po 2 kwadraty – razem 4.'
  - id: litera-l
    name: Litera L
    text: 'Trzy kwadraty w pionie i jeden z boku.'
  - id: litera-t
    name: Litera T
    text: 'Trzy kwadraty w rzędzie i jeden na środku pod spodem.'
  - id: schodek
    name: Schodek
    text: 'Dwa kwadraty u góry i dwa przesunięte u dołu.'
  - id: licznik
    name: Ten sam licznik
    text: 'Wszystkie figury zbudowano z **4** jednakowych kwadratów, więc mają **takie samo pole**.'
```

Wyobraź sobie, że masz $4$ jednakowe kwadratowe klocki (jak w grze Tetris). Możesz ułożyć z nich:

- długi pasek $4$ na $1$,
- kwadrat $2$ na $2$,
- literę **L** (trzy w pionie i jeden z boku),
- literę **T** (trzy w rzędzie i jeden na środku pod spodem),
- schodek (dwa u góry i dwa przesunięte u dołu).

Wszystkie te pięć figur ma zupełnie różne kształty, ale każda z nich składa się z dokładnie $4$ jednakowych kwadratów. Oznacza to, że **wszystkie mają dokładnie takie samo pole** – równe $4$ kwadratom jednostkowym!

To samo działa w drugą stronę: jeśli przetniesz papierowy prostokąt na dwa kawałki i ułożysz z nich nową figurę (bez nakładania kawałków na siebie), jej **pole w ogóle się nie zmieni**. Zmienia się tylko kształt!

## A co, gdy figura ma skośne boki?

Nie każda figura kończy się równo na liniach kratek. Czasem brzeg biegnie po przekątnej kratki i odcina dokładnie **połowę kwadratu** (trójkąt).

```scene
model: matematyka/kratki-pola
title: Łódka z połówek kratki
caption: Suwakiem dokładaj kratki – najpierw całe, potem połówki.
height: 420
params: { tryb: polowki }
controls:
  - { id: ile, label: Policzone kratki, type: slider, min: 0, max: 11, value: 0 }
steps:
  - title: Skośny brzeg
    text: 'Brzeg łódki miejscami biegnie **po przekątnej** kratki i tnie ją na dwie połowy.'
    state: { ile: 0 }
  - title: Całe kratki
    text: 'Najpierw liczymy **całe** kratki wewnątrz łódki. Jest ich **7**.'
    focus: cala
    state: { ile: 7 }
  - title: Połówki
    text: 'Teraz **połówki** kratek (trójkąty). Są **4**.'
    focus: polowka
    state: { ile: 11 }
  - title: Dwie połówki to jedna kratka
    text: 'Cztery połówki składają się w **2** całe kratki. Pole łódki: $7 + 2 = 9$ kratek.'
    focus: licznik
    state: { ile: 11 }
parts:
  - id: cala
    name: Całe kratki
    text: 'Kratki w całości wewnątrz figury – każda to 1.'
  - id: polowka
    name: Połówka kratki
    text: 'Brzeg po przekątnej odcina **pół** kratki: $\frac{1}{2} + \frac{1}{2} = 1$.'
  - id: licznik
    name: Rachunek
    text: 'Całe kratki plus połowa liczby połówek.'
```

Wtedy liczenie pola jest jak układanie puzzli:

1. Najpierw policz wszystkie **całe kratki** wewnątrz figury.
2. Potem poszukaj **połówek kratek** – każde dwie połówki składają się w **jedną całą kratkę** ($\frac{1}{2} + \frac{1}{2} = 1$).
3. Dodaj oba wyniki.

Przykład: figura w zeszycie zawiera $7$ całych kratek i $4$ połówki kratki. Cztery połówki dają $2$ całe kratki, więc pole figury wynosi $7 + 2 = 9$ kratek.

## Poćwicz liczenie kwadratami

```match
title: Dopasuj opis figury do jej pola
pairs:
  - { left: 'pasek z 1 rzędu po 7 kratek', right: '7 kratek' }
  - { left: 'kwadrat z 3 rzędów po 3 kratki', right: '9 kratek' }
  - { left: 'figura z 5 całych kratek i 2 połówek', right: '6 kratek' }
  - { left: 'figura z 4 całych kratek i 6 połówek', right: '7 kratek' }
  - { left: 'dwa oddzielne kwadraty po 4 kratki każdy', right: '8 kratek' }
```

```reveal
title: Zadanie 1 – kto ma większy taras?
prompt: 'Kacper ułożył taras z 18 płytek. Maja ułożyła swój taras z 12 płytek, ale każda płytka Mai jest dokładnie 2 razy większa (ma dwa razy większe pole) od płytki Kacpra. Który taras ma większe pole?'
hint: Zamień płytki Mai na małe płytki Kacpra. Ile małych płytek zmieści się na tarasie Mai?
answer: 'Skoro jedna duża płytka Mai ma takie pole jak $2$ małe płytki Kacpra, to $12$ płytek Mai odpowiada $12 \cdot 2 = 24$ małym płytkom. Porównujemy w tej samej jednostce: $24 > 18$, więc **taras Mai ma większe pole**.'
```

```reveal
title: Zadanie 2 – latawiec z połówek kratki
prompt: 'Hania narysowała na kartce w kratkę kształt przypominający domek. Dół to kwadrat o boku 4 kratek, a dach to trójkąt złożony z 2 całych kratek i 4 połówek kratki. Jakie pole (w kratkach) ma cały domek?'
hint: Policz osobno kratki w kwadratowej ścianie i w dachu, pamiętając, że 2 połówki to 1 cała kratka.
answer: 'Ściana domku to $4$ rzędy po $4$ kratki, czyli $4 \cdot 4 = 16$ kratek. Dach ma $2$ całe kratki oraz $4$ połówki, czyli $2 + 2 = 4$ kratki. Cały domek ma pole $16 + 4 = \mathbf{20}$ **kratek**.'
```

```reveal
title: Zadanie 3 – tangramowa zagadka
prompt: 'Z kwadratowej kartki papieru o polu 16 kratek wycięto dwa jednakowe trójkąty (przecinając kwadrat po przekątnej) i ułożono z nich jeden duży trójkąt. Jakie pole ma ten nowy duży trójkąt?'
hint: Czy podczas cięcia i przekładania kawałków ubyło lub przybyło papieru?
answer: 'Pole dużego trójkąta nadal wynosi **16 kratek**. Rozcięcie figury i ułożenie kawałków w inny kształt (bez ich nakładania) nigdy nie zmienia pola!'
```

## Sprawdź się

```quiz
title: Sprawdź, czy rozumiesz pojęcie pola
questions:
  - question: Kiedy pytamy o pole figury, chcemy wiedzieć…
    options:
      - text: ile jednakowych kwadratów jednostkowych mieści się wewnątrz tej figury
        correct: true
      - text: jaka jest długość wszystkich jej boków razem
        feedback: Suma długości boków to obwód, a nie pole.
      - text: ile ma wierzchołków
      - text: czy jej boki są równoległe
  - question: Dlaczego do mierzenia pola wybieramy kwadraty, a nie koła?
    options:
      - text: bo kwadraty układają się szczelnie obok siebie bez pustych szpar
        correct: true
      - text: bo koła są zawsze większe od kwadratów
      - text: bo kwadraty łatwiej pokolorować
      - text: bo koła nie mają pola
        feedback: Koła jak najbardziej mają pole, tylko nie potrafią szczelnie pokryć powierzchni.
  - question: Figura składa się z 9 całych kratek i 6 połówek kratki. Ile wynosi jej pole?
    options:
      - text: '12 kratek'
        correct: true
      - text: '15 kratek'
        feedback: 'Policz uważnie: 6 połówek to 3 całe kratki, a nie 6.'
      - text: '10 kratek'
      - text: '11 kratek'
    explanation: 'Sześć połówek daje $6 : 2 = 3$ całe kratki. Razem: $9 + 3 = 12$ kratek.'
  - question: 'Z 6 jednakowych kwadratów ułożono prostokąt 3 na 2 oraz literę L. Które zdanie jest prawdziwe?'
    options:
      - text: Obie figury mają dokładnie takie samo pole.
        correct: true
      - text: Prostokąt ma większe pole, bo jest bardziej zwarty.
        feedback: Kształt nie zmienia pola – obie figury zbudowano z 6 takich samych kwadratów.
      - text: Litera L ma większe pole, bo jest dłuższa.
      - text: Nie da się porównać pól figur o różnych kształtach.
```

## Podsumowanie

- **Pole figury** mówi, jak duża jest jej powierzchnia – ile jednakowych kwadratów jednostkowych zmieści się w środku bez przerw i nakładania.
- Porównywać pola można tylko wtedy, gdy obie figury zmierzono **taką samą jednostką**.
- Dwie figury o zupełnie różnych kształtach mogą mieć **takie samo pole**, a rozcięcie i ponowne ułożenie kawałków nie zmienia pola.
- Dwie połówki kwadratu jednostkowego dają razem **jeden cały kwadrat**.
